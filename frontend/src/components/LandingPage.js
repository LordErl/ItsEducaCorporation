import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { BarChart3, TrendingUp, Users, DollarSign, GraduationCap, Shield } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LandingPage({ onLogin }) {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${API}/auth/login`, loginData);
      toast.success('Login realizado com sucesso!');
      onLogin(response.data.access_token, response.data.user);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/auth/register`, registerData);
      toast.success('Cadastro realizado! Faça login para continuar.');
      setRegisterData({ name: '', email: '', password: '' });
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Erro ao cadastrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen animated-gradient">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-screen">
          {/* Logo */}
          <div className="mb-8 text-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_c31c1325-3688-4e07-be00-81cf2a9f4440/artifacts/6ze7v4uw_Vertical-Colorida.png" 
              alt="UNICEPLAC" 
              className="h-32 mx-auto mb-6 drop-shadow-xl"
              data-testid="uniceplac-logo"
            />
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4" style={{ fontFamily: 'Space Grotesk' }}>
              <span className="gradient-text">Gestão Estratégica</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Plataforma completa de dashboards de performance para excelência institucional
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12 max-w-4xl">
            <div className="glass-card p-6 rounded-2xl text-center" data-testid="feature-educational">
              <GraduationCap className="w-10 h-10 mx-auto mb-3 text-emerald-700" />
              <h3 className="font-semibold text-gray-800">Educacional</h3>
              <p className="text-sm text-gray-600 mt-1">Retenção & Performance</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center" data-testid="feature-financial">
              <DollarSign className="w-10 h-10 mx-auto mb-3 text-amber-600" />
              <h3 className="font-semibold text-gray-800">Financeiro</h3>
              <p className="text-sm text-gray-600 mt-1">Receitas & Liquidez</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center" data-testid="feature-hr">
              <Users className="w-10 h-10 mx-auto mb-3 text-emerald-700" />
              <h3 className="font-semibold text-gray-800">RH</h3>
              <p className="text-sm text-gray-600 mt-1">Pessoas & Produtividade</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center" data-testid="feature-strategic">
              <TrendingUp className="w-10 h-10 mx-auto mb-3 text-amber-600" />
              <h3 className="font-semibold text-gray-800">Estratégico</h3>
              <p className="text-sm text-gray-600 mt-1">KPIs & Crescimento</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center" data-testid="feature-3d">
              <BarChart3 className="w-10 h-10 mx-auto mb-3 text-emerald-700" />
              <h3 className="font-semibold text-gray-800">Visualizações 3D</h3>
              <p className="text-sm text-gray-600 mt-1">Dados Imersivos</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center" data-testid="feature-security">
              <Shield className="w-10 h-10 mx-auto mb-3 text-amber-600" />
              <h3 className="font-semibold text-gray-800">Segurança</h3>
              <p className="text-sm text-gray-600 mt-1">Dados Protegidos</p>
            </div>
          </div>

          {/* Auth Card */}
          <Card className="w-full max-w-md glass-card border-none shadow-2xl" data-testid="auth-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>Acesso à Plataforma</CardTitle>
              <CardDescription>Entre ou cadastre-se para começar</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="login" data-testid="login-tab">Login</TabsTrigger>
                  <TabsTrigger value="register" data-testid="register-tab">Cadastro</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4" data-testid="login-form">
                    <div>
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="seu@email.com"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        required
                        data-testid="login-email-input"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="login-password">Senha</Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        required
                        data-testid="login-password-input"
                        className="mt-1"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 text-white font-semibold py-6 rounded-xl"
                      disabled={loading}
                      data-testid="login-submit-button"
                    >
                      {loading ? 'Entrando...' : 'Entrar'}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="register">
                  <form onSubmit={handleRegister} className="space-y-4" data-testid="register-form">
                    <div>
                      <Label htmlFor="register-name">Nome Completo</Label>
                      <Input
                        id="register-name"
                        type="text"
                        placeholder="Seu nome"
                        value={registerData.name}
                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                        required
                        data-testid="register-name-input"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="register-email">Email</Label>
                      <Input
                        id="register-email"
                        type="email"
                        placeholder="seu@email.com"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        required
                        data-testid="register-email-input"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="register-password">Senha</Label>
                      <Input
                        id="register-password"
                        type="password"
                        placeholder="••••••••"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        required
                        data-testid="register-password-input"
                        className="mt-1"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold py-6 rounded-xl"
                      disabled={loading}
                      data-testid="register-submit-button"
                    >
                      {loading ? 'Cadastrando...' : 'Cadastrar'}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="mt-12 text-center text-sm text-gray-500">
            <p>© 2025 UNICEPLAC - Plataforma de Gestão Estratégica</p>
          </div>
        </div>
      </div>
    </div>
  );
}