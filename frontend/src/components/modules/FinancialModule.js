import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, AlertCircle, CreditCard, Maximize2 } from 'lucide-react';
import DrillDownModal from '@/components/DrillDownModal';
import RevenueDrillDown from '@/components/drilldowns/RevenueDrillDown';
import DefaultDrillDown from '@/components/drilldowns/DefaultDrillDown';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B'];

export default function FinancialModule() {
  const [revenueData, setRevenueData] = useState(null);
  const [defaultData, setDefaultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [drillDownModal, setDrillDownModal] = useState({ open: false, type: null, data: null });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [revenue, defaultInfo] = await Promise.all([
        axios.get(`${API}/dashboard/financial/revenue`),
        axios.get(`${API}/dashboard/financial/default`)
      ]);
      setRevenueData(revenue.data);
      setDefaultData(defaultInfo.data);
    } catch (error) {
      console.error('Error fetching financial data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map(i => <div key={i} className="skeleton h-96 rounded-xl"></div>)}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3" style={{ fontFamily: 'Space Grotesk' }}>
          <DollarSign className="w-10 h-10 text-amber-600" />
          <span className="gradient-text">Módulo Financeiro</span>
        </h1>
        <p className="text-gray-600">Liquidez, inadimplência e sustentabilidade econômica</p>
      </div>

      {/* KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card glass-card border-none" data-testid="kpi-monthly-revenue">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Receita Mensal</p>
                <p className="text-2xl font-bold text-emerald-700">
                  R$ {(revenueData?.monthlyRevenue / 1000000).toFixed(1)}M
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-emerald-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-yearly-revenue">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Receita Anual</p>
                <p className="text-2xl font-bold gold-accent">
                  R$ {(revenueData?.yearlyRevenue / 1000000).toFixed(0)}M
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-default-rate">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Inadimplência</p>
                <p className="text-2xl font-bold text-red-600">{defaultData?.defaultRate}%</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-overdue-amount">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Total em Atraso</p>
                <p className="text-2xl font-bold neon-glow" style={{ color: '#D97706' }}>
                  R$ {(defaultData?.totalOverdue / 1000000).toFixed(1)}M
                </p>
              </div>
              <CreditCard className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Dashboard */}
      <Card 
        className="dashboard-card glass-card border-none cursor-pointer hover:shadow-2xl transition-all" 
        data-testid="dashboard-revenue"
        onClick={() => setDrillDownModal({ open: true, type: 'revenue', data: revenueData })}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Painel de Receita Recorrente e Faturamento</CardTitle>
              <CardDescription>Análise mensal e por produto educacional</CardDescription>
            </div>
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-amber-600 dark:hover:text-amber-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Revenue Trend */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Receita Mensal vs Orçado</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData?.byMonth || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => `R$ ${(value / 1000000).toFixed(2)}M`}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#2D5016" 
                    strokeWidth={3} 
                    name="Realizado" 
                    dot={{ fill: '#2D5016', r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="budgeted" 
                    stroke="#D97706" 
                    strokeWidth={2} 
                    strokeDasharray="5 5" 
                    name="Orçado"
                    dot={{ fill: '#D97706', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue by Product */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Receita por Produto Educacional</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={revenueData?.byProduct || []}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={(entry) => `${entry.product}: R$ ${(entry.revenue / 1000000).toFixed(0)}M`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="revenue"
                  >
                    {(revenueData?.byProduct || []).map((entry, index) => (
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
                    formatter={(value) => `R$ ${(value / 1000000).toFixed(2)}M`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Budget Performance */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Performance Anual</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-card p-6 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Orçado</p>
                <p className="text-2xl font-bold text-gray-800">
                  R$ {(revenueData?.budgeted / 1000000).toFixed(0)}M
                </p>
              </div>
              <div className="glass-card p-6 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Realizado</p>
                <p className="text-2xl font-bold text-emerald-700">
                  R$ {(revenueData?.realized / 1000000).toFixed(0)}M
                </p>
              </div>
              <div className="glass-card p-6 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Variação</p>
                <p className={`text-2xl font-bold ${revenueData?.variance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {revenueData?.variance}%
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Default Dashboard */}
      <Card 
        className="dashboard-card glass-card border-none cursor-pointer hover:shadow-2xl transition-all" 
        data-testid="dashboard-default"
        onClick={() => setDrillDownModal({ open: true, type: 'default', data: defaultData })}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Relatório de Inadimplência por Curso e Unidade</CardTitle>
              <CardDescription>Análise detalhada e curva de aging</CardDescription>
            </div>
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-amber-600 dark:hover:text-amber-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Default by Course */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Inadimplência por Curso</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={defaultData?.byCourse || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="course" stroke="#6b7280" angle={-45} textAnchor="end" height={80} />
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
                  <Bar dataKey="rate" fill="#DC2626" name="Taxa (%)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Aging Curve - 3D Area Chart */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Curva de Aging (Visualização 3D)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={defaultData?.aging || []}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#DC2626" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#DC2626" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="range" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => `R$ ${(value / 1000).toFixed(0)}K`}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#DC2626" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorAmount)" 
                    name="Valor em Atraso"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Default Details Table */}
          <div className="mt-6 overflow-x-auto">
            <h3 className="text-lg font-semibold mb-4">Detalhamento por Curso</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-amber-600">
                  <th className="text-left py-3 px-4">Curso</th>
                  <th className="text-center py-3 px-4">Taxa (%)</th>
                  <th className="text-center py-3 px-4">Valor em Atraso</th>
                  <th className="text-center py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {defaultData?.byCourse?.map((course, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-amber-50/30 transition-colors">
                    <td className="py-3 px-4 font-medium">{course.course}</td>
                    <td className="text-center py-3 px-4 font-semibold">{course.rate}%</td>
                    <td className="text-center py-3 px-4">
                      R$ {(course.amount / 1000).toFixed(0)}K
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className={`status-badge ${course.rate < 15 ? 'positive' : course.rate < 20 ? 'neutral' : 'negative'}`}>
                        {course.rate < 15 ? 'Controlado' : course.rate < 20 ? 'Atenção' : 'Crítico'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Drill-Down Modals */}
      <DrillDownModal
        open={drillDownModal.open && drillDownModal.type === 'revenue'}
        onClose={() => setDrillDownModal({ open: false, type: null, data: null })}
        title="Análise Completa de Receita e Faturamento"
        description="Visão detalhada com projeções e análise multi-dimensional"
      >
        <RevenueDrillDown data={drillDownModal.data} />
      </DrillDownModal>

      <DrillDownModal
        open={drillDownModal.open && drillDownModal.type === 'default'}
        onClose={() => setDrillDownModal({ open: false, type: null, data: null })}
        title="Análise Completa de Inadimplência"
        description="Perfil dos inadimplentes e efetividade de ações de recuperação"
      >
        <DefaultDrillDown data={drillDownModal.data} />
      </DrillDownModal>
    </div>
  );
}