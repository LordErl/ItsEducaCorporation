from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt
from zeep import Client
from zeep.transports import Transport
import asyncio
from concurrent.futures import ThreadPoolExecutor

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
SECRET_KEY = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 480

# Security
security = HTTPBearer()

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Thread pool for SOAP calls
executor = ThreadPoolExecutor(max_workers=5)

# ==================== MODELS ====================

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    name: str
    role: str = "user"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: str
    password: str
    name: str

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class SOAPRequest(BaseModel):
    endpoint: str
    method: str
    params: Optional[Dict[str, Any]] = {}

class DashboardData(BaseModel):
    dashboard_id: str
    data: Dict[str, Any]
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# ==================== AUTH HELPERS ====================

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        
        user = await db.users.find_one({"id": user_id}, {"_id": 0})
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return User(**user)
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# ==================== SOAP HELPER ====================

def call_soap_sync(endpoint: str, method: str, params: dict) -> dict:
    """
    Synchronous SOAP call - to be run in thread pool
    For now, returns mock data. Replace with actual SOAP implementation:
    
    client = Client(endpoint)
    result = getattr(client.service, method)(**params)
    return result
    """
    # Mock data for demonstration
    mock_data = {
        "success": True,
        "data": {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "values": [10, 20, 30, 40, 50],
            "labels": ["Jan", "Feb", "Mar", "Apr", "May"]
        }
    }
    return mock_data

async def call_soap(endpoint: str, method: str, params: dict) -> dict:
    """Async wrapper for SOAP calls"""
    loop = asyncio.get_event_loop()
    result = await loop.run_in_executor(executor, call_soap_sync, endpoint, method, params)
    return result

# ==================== AUTH ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "UNICEPLAC - Plataforma de Gestão Estratégica API", "status": "online"}

@api_router.post("/auth/register", response_model=User)
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_dict = user_data.model_dump()
    hashed_pwd = hash_password(user_dict.pop('password'))
    
    user_obj = User(**user_dict)
    doc = user_obj.model_dump()
    doc['password'] = hashed_pwd
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.users.insert_one(doc)
    return user_obj

@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(credentials.password, user['password']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Create access token
    access_token = create_access_token(data={"sub": user['id']})
    
    # Convert timestamp back to datetime for User model
    if isinstance(user['created_at'], str):
        user['created_at'] = datetime.fromisoformat(user['created_at'])
    
    user_obj = User(**{k: v for k, v in user.items() if k != 'password'})
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user=user_obj
    )

@api_router.get("/auth/me", response_model=User)
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

# ==================== DASHBOARD ROUTES ====================

@api_router.post("/dashboard/data")
async def get_dashboard_data(
    soap_request: SOAPRequest,
    current_user: User = Depends(get_current_user)
):
    """
    Fetch data via SOAP and return JSON
    Replace endpoint/method/params with actual SOAP configuration
    """
    try:
        result = await call_soap(
            soap_request.endpoint,
            soap_request.method,
            soap_request.params
        )
        return result
    except Exception as e:
        logging.error(f"SOAP call failed: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch dashboard data")

# Mock data endpoints for each dashboard module
@api_router.get("/dashboard/educational/retention")
async def get_retention_data(current_user: User = Depends(get_current_user)):
    return {
        "evasionRate": 15.5,
        "retentionRate": 84.5,
        "byCourse": [
            {"course": "Engenharia", "evasion": 12.3},
            {"course": "Medicina", "evasion": 8.1},
            {"course": "Direito", "evasion": 18.7},
            {"course": "Administração", "evasion": 21.2}
        ],
        "byPeriod": [
            {"period": "2024.1", "rate": 14.2},
            {"period": "2024.2", "rate": 15.5},
            {"period": "2025.1", "rate": 13.8}
        ],
        "reasons": [
            {"reason": "Financeiro", "percentage": 45},
            {"reason": "Desempenho Acadêmico", "percentage": 25},
            {"reason": "Mudança de Cidade", "percentage": 15},
            {"reason": "Outros", "percentage": 15}
        ]
    }

@api_router.get("/dashboard/educational/performance")
async def get_academic_performance(current_user: User = Depends(get_current_user)):
    return {
        "averageGrade": 7.8,
        "approvalRate": 89.3,
        "disapprovalRate": 10.7,
        "byDiscipline": [
            {"discipline": "Cálculo I", "average": 6.5, "approval": 75.2},
            {"discipline": "Física", "average": 7.2, "approval": 82.1},
            {"discipline": "Programação", "average": 8.3, "approval": 91.5},
            {"discipline": "Química", "average": 7.0, "approval": 80.3}
        ],
        "professorPerformance": [
            {"professor": "Dr. Silva", "rating": 4.5, "approval": 92.1},
            {"professor": "Dra. Santos", "rating": 4.8, "approval": 94.3},
            {"professor": "Prof. Lima", "rating": 4.2, "approval": 87.5}
        ]
    }

@api_router.get("/dashboard/financial/revenue")
async def get_revenue_data(current_user: User = Depends(get_current_user)):
    return {
        "monthlyRevenue": 8500000,
        "yearlyRevenue": 95000000,
        "budgeted": 100000000,
        "realized": 95000000,
        "variance": -5.0,
        "byMonth": [
            {"month": "Jan", "revenue": 7800000, "budgeted": 8000000},
            {"month": "Fev", "revenue": 8200000, "budgeted": 8000000},
            {"month": "Mar", "revenue": 8500000, "budgeted": 8500000},
            {"month": "Abr", "revenue": 8300000, "budgeted": 8500000},
            {"month": "Mai", "revenue": 8700000, "budgeted": 8500000}
        ],
        "byProduct": [
            {"product": "Graduação", "revenue": 65000000},
            {"product": "Pós-Graduação", "revenue": 20000000},
            {"product": "Cursos Livres", "revenue": 10000000}
        ]
    }

@api_router.get("/dashboard/financial/default")
async def get_default_data(current_user: User = Depends(get_current_user)):
    return {
        "defaultRate": 18.5,
        "totalOverdue": 2500000,
        "byCourse": [
            {"course": "Engenharia", "rate": 15.2, "amount": 450000},
            {"course": "Medicina", "rate": 8.3, "amount": 200000},
            {"course": "Direito", "rate": 22.1, "amount": 680000},
            {"course": "Administração", "rate": 25.4, "amount": 820000}
        ],
        "aging": [
            {"range": "0-30 dias", "amount": 800000, "percentage": 32},
            {"range": "31-60 dias", "amount": 600000, "percentage": 24},
            {"range": "61-90 dias", "amount": 450000, "percentage": 18},
            {"range": ">90 dias", "amount": 650000, "percentage": 26}
        ]
    }

@api_router.get("/dashboard/hr/headcount")
async def get_hr_data(current_user: User = Depends(get_current_user)):
    return {
        "totalEmployees": 450,
        "averageCost": 8500,
        "payrollPercentage": 42.3,
        "byDepartment": [
            {"department": "Acadêmico", "count": 280, "cost": 2380000},
            {"department": "Administrativo", "count": 120, "cost": 1020000},
            {"department": "Operacional", "count": 50, "cost": 425000}
        ],
        "turnoverRate": 12.5,
        "absenteeismRate": 3.2
    }

@api_router.get("/dashboard/strategic/kpis")
async def get_strategic_kpis(current_user: User = Depends(get_current_user)):
    return {
        "activeStudents": 5200,
        "ebitda": 15000000,
        "ebitdaMargin": 17.5,
        "nps": 72,
        "operationalEfficiency": 85.3,
        "quarterlyGrowth": 8.5,
        "marketShare": 12.3,
        "byUnit": [
            {"unit": "Campus Norte", "students": 2100, "revenue": 38000000, "margin": 18.2},
            {"unit": "Campus Sul", "students": 1800, "revenue": 32000000, "margin": 16.8},
            {"unit": "Campus Centro", "students": 1300, "revenue": 25000000, "margin": 17.1}
        ]
    }

# ==================== MOUNT ROUTER ====================

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
    executor.shutdown(wait=False)