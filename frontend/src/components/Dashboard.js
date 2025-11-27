import { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, X, GraduationCap, DollarSign, Users, Target, Home } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import EducationalModule from './modules/EducationalModule';
import FinancialModule from './modules/FinancialModule';
import HRModule from './modules/HRModule';
import StrategicModule from './modules/StrategicModule';
import DashboardHome from './DashboardHome';

export default function Dashboard({ user, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const modules = [
    { id: 'home', name: 'Início', icon: Home, path: '/dashboard', color: 'text-gray-700' },
    { id: 'educational', name: 'Educacional', icon: GraduationCap, path: '/dashboard/educational', color: 'text-emerald-700' },
    { id: 'financial', name: 'Financeiro', icon: DollarSign, path: '/dashboard/financial', color: 'text-amber-600' },
    { id: 'hr', name: 'Recursos Humanos', icon: Users, path: '/dashboard/hr', color: 'text-emerald-700' },
    { id: 'strategic', name: 'Estratégico', icon: Target, path: '/dashboard/strategic', color: 'text-amber-600' },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50/30 to-amber-50/30">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 z-50">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
              data-testid="menu-toggle-button"
            >
              {sidebarOpen ? <X /> : <Menu />}
            </Button>
            <img 
              src="https://customer-assets.emergentagent.com/job_c31c1325-3688-4e07-be00-81cf2a9f4440/artifacts/6ze7v4uw_Vertical-Colorida.png" 
              alt="UNICEPLAC" 
              className="h-10"
              data-testid="dashboard-logo"
            />
            <h1 className="text-xl font-bold hidden md:block" style={{ fontFamily: 'Space Grotesk' }}>
              <span className="gradient-text">Gestão Estratégica</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200" data-testid="user-name">{user?.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
            </div>
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white dark:border-emerald-600 dark:text-emerald-400"
              data-testid="logout-button"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700 z-40 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
        data-testid="sidebar"
      >
        <nav className="p-4 space-y-2">
          {modules.map((module) => {
            const Icon = module.icon;
            const active = isActive(module.path);
            return (
              <button
                key={module.id}
                onClick={() => {
                  navigate(module.path);
                  if (window.innerWidth < 1024) setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-lg'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
                data-testid={`module-${module.id}-button`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-white' : module.color}`} />
                <span>{module.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div
        className={`pt-16 transition-all duration-300 ${
          sidebarOpen ? 'lg:pl-64' : 'pl-0'
        }`}
      >
        <div className="p-4 md:p-8">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/educational/*" element={<EducationalModule />} />
            <Route path="/financial/*" element={<FinancialModule />} />
            <Route path="/hr/*" element={<HRModule />} />
            <Route path="/strategic/*" element={<StrategicModule />} />
          </Routes>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}