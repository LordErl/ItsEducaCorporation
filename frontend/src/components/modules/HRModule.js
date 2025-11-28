import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Briefcase, TrendingDown, DollarSign, Maximize2 } from 'lucide-react';
import DrillDownModal from '@/components/DrillDownModal';
import HRDrillDown from '@/components/drilldowns/HRDrillDown';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const COLORS = ['#2D5016', '#D97706', '#059669'];

export default function HRModule() {
  const [hrData, setHrData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [drillDownModal, setDrillDownModal] = useState({ open: false, data: null });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/hr/headcount`);
      setHrData(response.data);
    } catch (error) {
      console.error('Error fetching HR data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2].map(i => <div key={i} className="skeleton h-96 rounded-xl"></div>)}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3" style={{ fontFamily: 'Space Grotesk' }}>
          <Users className="w-10 h-10 text-emerald-700" />
          <span className="gradient-text">Módulo Recursos Humanos</span>
        </h1>
        <p className="text-gray-600">Produtividade, engajamento e eficiência de custos</p>
      </div>

      {/* KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card glass-card border-none" data-testid="kpi-total-employees">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Colaboradores</p>
                <p className="text-3xl font-bold text-emerald-700">{hrData?.totalEmployees}</p>
              </div>
              <Users className="w-10 h-10 text-emerald-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-average-cost">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Custo Médio</p>
                <p className="text-3xl font-bold gold-accent">
                  R$ {hrData?.averageCost?.toLocaleString('pt-BR')}
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-turnover">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Turnover</p>
                <p className="text-3xl font-bold text-orange-600">{hrData?.turnoverRate}%</p>
              </div>
              <TrendingDown className="w-10 h-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-payroll-percentage">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Folha/Receita</p>
                <p className="text-3xl font-bold neon-glow" style={{ color: '#D97706' }}>
                  {hrData?.payrollPercentage}%
                </p>
              </div>
              <Briefcase className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* HR Dashboard */}
      <Card 
        className="dashboard-card glass-card border-none cursor-pointer hover:shadow-2xl transition-all" 
        data-testid="dashboard-headcount"
        onClick={() => setDrillDownModal({ open: true, data: hrData })}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Relatório de Custo de Pessoal por Unidade</CardTitle>
              <CardDescription>Análise de headcount e custos por departamento</CardDescription>
            </div>
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Headcount by Department */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Headcount por Departamento</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={hrData?.byDepartment || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="department" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="count" fill="#2D5016" name="Colaboradores" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Cost Distribution - 3D Pie Chart */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Distribuição de Custos (3D)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={hrData?.byDepartment || []}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={(entry) => `${entry.department}: R$ ${(entry.cost / 1000).toFixed(0)}K`}
                    outerRadius={100}
                    innerRadius={50}
                    fill="#8884d8"
                    dataKey="cost"
                  >
                    {(hrData?.byDepartment || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => `R$ ${(value / 1000).toFixed(0)}K`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Details Table */}
          <div className="mt-6 overflow-x-auto">
            <h3 className="text-lg font-semibold mb-4">Detalhamento por Departamento</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-emerald-700">
                  <th className="text-left py-3 px-4">Departamento</th>
                  <th className="text-center py-3 px-4">Colaboradores</th>
                  <th className="text-center py-3 px-4">Custo Total</th>
                  <th className="text-center py-3 px-4">Custo Médio</th>
                  <th className="text-center py-3 px-4">% do Total</th>
                </tr>
              </thead>
              <tbody>
                {hrData?.byDepartment?.map((dept, index) => {
                  const totalCost = hrData.byDepartment.reduce((sum, d) => sum + d.cost, 0);
                  const percentage = ((dept.cost / totalCost) * 100).toFixed(1);
                  const avgCost = (dept.cost / dept.count).toFixed(0);
                  return (
                    <tr key={index} className="border-b border-gray-200 hover:bg-emerald-50/30 transition-colors">
                      <td className="py-3 px-4 font-medium">{dept.department}</td>
                      <td className="text-center py-3 px-4 font-semibold">{dept.count}</td>
                      <td className="text-center py-3 px-4">R$ {(dept.cost / 1000).toFixed(0)}K</td>
                      <td className="text-center py-3 px-4 gold-accent">R$ {avgCost}</td>
                      <td className="text-center py-3 px-4">
                        <span className="status-badge neutral">{percentage}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card border-none bg-gradient-to-br from-orange-50 to-red-50" data-testid="card-turnover-details">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Painel de Turnover e Absenteismo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-white/60 rounded-xl">
              <div>
                <p className="text-sm text-gray-600 mb-1">Taxa de Rotatividade</p>
                <p className="text-3xl font-bold text-orange-600">{hrData?.turnoverRate}%</p>
              </div>
              <TrendingDown className="w-12 h-12 text-orange-600" />
            </div>
            <div className="flex justify-between items-center p-4 bg-white/60 rounded-xl">
              <div>
                <p className="text-sm text-gray-600 mb-1">Absenteismo</p>
                <p className="text-3xl font-bold text-red-600">{hrData?.absenteeismRate}%</p>
              </div>
              <Users className="w-12 h-12 text-red-600" />
            </div>
            <div className="p-4 bg-white/60 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">Status Geral</p>
              <div className="flex gap-2">
                <span className={`status-badge ${hrData?.turnoverRate < 15 ? 'positive' : 'neutral'}`}>
                  Turnover: {hrData?.turnoverRate < 15 ? 'Saudável' : 'Atenção'}
                </span>
                <span className={`status-badge ${hrData?.absenteeismRate < 5 ? 'positive' : 'neutral'}`}>
                  Absenteismo: {hrData?.absenteeismRate < 5 ? 'Controlado' : 'Atenção'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-gradient-to-br from-emerald-50 to-green-50" data-testid="card-cost-analysis">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Análise de Custos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-white/60 rounded-xl">
              <div>
                <p className="text-sm text-gray-600 mb-1">Custo Médio por Colaborador</p>
                <p className="text-2xl font-bold gold-accent">R$ {hrData?.averageCost?.toLocaleString('pt-BR')}</p>
              </div>
              <DollarSign className="w-12 h-12 text-amber-600" />
            </div>
            <div className="flex justify-between items-center p-4 bg-white/60 rounded-xl">
              <div>
                <p className="text-sm text-gray-600 mb-1">% Folha sobre Receita</p>
                <p className="text-2xl font-bold text-emerald-700">{hrData?.payrollPercentage}%</p>
              </div>
              <Briefcase className="w-12 h-12 text-emerald-700" />
            </div>
            <div className="p-4 bg-white/60 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">Eficiência de Custos</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-emerald-600 to-emerald-500 h-3 rounded-full"
                  style={{ width: `${100 - hrData?.payrollPercentage}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {hrData?.payrollPercentage < 45 ? 'Excelente controle de custos' : 'Atenção para otimização'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Drill-Down Modal */}
      <DrillDownModal
        open={drillDownModal.open}
        onClose={() => setDrillDownModal({ open: false, data: null })}
        title="Análise Completa de Recursos Humanos"
        description="Performance detalhada de turnover, satisfação e custos"
      >
        <HRDrillDown data={drillDownModal.data} />
      </DrillDownModal>
    </div>
  );
}