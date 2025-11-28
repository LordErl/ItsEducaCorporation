import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { Target, TrendingUp, Award, DollarSign, Users, Shield, Maximize2 } from 'lucide-react';
import DrillDownModal from '@/components/DrillDownModal';
import StrategicDrillDown from '@/components/drilldowns/StrategicDrillDown';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function StrategicModule() {
  const [kpiData, setKpiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [drillDownModal, setDrillDownModal] = useState({ open: false, data: null });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/strategic/kpis`);
      setKpiData(response.data);
    } catch (error) {
      console.error('Error fetching strategic data:', error);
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

  // Prepare data for Balanced Scorecard
  const balancedScorecardData = [
    { perspective: 'Financeira', score: 85, target: 90 },
    { perspective: 'Clientes', score: kpiData?.nps || 72, target: 80 },
    { perspective: 'Processos', score: kpiData?.operationalEfficiency || 85, target: 90 },
    { perspective: 'Aprendizado', score: 78, target: 85 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3" style={{ fontFamily: 'Space Grotesk' }}>
          <Target className="w-10 h-10 text-amber-600" />
          <span className="gradient-text">Módulo Estratégico</span>
        </h1>
        <p className="text-gray-600">Tomada de decisão, performance global e crescimento</p>
      </div>

      {/* KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card glass-card border-none" data-testid="kpi-active-students">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Alunos Ativos</p>
                <p className="text-3xl font-bold text-emerald-700">
                  {kpiData?.activeStudents?.toLocaleString('pt-BR')}
                </p>
              </div>
              <Users className="w-10 h-10 text-emerald-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-ebitda">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">EBITDA</p>
                <p className="text-2xl font-bold gold-accent">
                  R$ {(kpiData?.ebitda / 1000000).toFixed(1)}M
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-nps">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">NPS</p>
                <p className="text-3xl font-bold text-emerald-700">{kpiData?.nps}</p>
              </div>
              <Award className="w-10 h-10 text-emerald-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-quarterly-growth">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Crescimento</p>
                <p className="text-3xl font-bold neon-glow" style={{ color: '#D97706' }}>
                  +{kpiData?.quarterlyGrowth}%
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Balanced Scorecard - 3D Radar */}
      <Card 
        className="dashboard-card glass-card border-none cursor-pointer hover:shadow-2xl transition-all" 
        data-testid="dashboard-balanced-scorecard"
        onClick={() => setDrillDownModal({ open: true, data: kpiData })}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Painel de Indicadores Corporativos (Balanced Scorecard 3D)</CardTitle>
              <CardDescription>Visão integrada das quatro perspectivas estratégicas</CardDescription>
            </div>
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-amber-600 dark:hover:text-amber-500" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Performance por Perspectiva</h3>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={balancedScorecardData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="perspective" stroke="#6b7280" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
                  <Radar 
                    name="Real" 
                    dataKey="score" 
                    stroke="#2D5016" 
                    fill="#2D5016" 
                    fillOpacity={0.6}
                    strokeWidth={2}
                  />
                  <Radar 
                    name="Meta" 
                    dataKey="target" 
                    stroke="#D97706" 
                    fill="#D97706" 
                    fillOpacity={0.3}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Performance Details */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Detalhamento do Scorecard</h3>
              <div className="space-y-4">
                {balancedScorecardData.map((item, index) => (
                  <div key={index} className="p-4 glass-card rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">{item.perspective}</span>
                      <span className={`font-bold ${item.score >= item.target ? 'text-emerald-700' : 'text-orange-600'}`}>
                        {item.score}/{item.target}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${item.score >= item.target ? 'bg-gradient-to-r from-emerald-600 to-emerald-500' : 'bg-gradient-to-r from-orange-600 to-orange-500'}`}
                        style={{ width: `${(item.score / item.target) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.score >= item.target ? 'Meta atingida' : `${(item.target - item.score).toFixed(0)} pontos para meta`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance by Unit */}
      <Card className="dashboard-card glass-card border-none" data-testid="dashboard-unit-performance">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Relatório de Performance das Unidades / Campi</CardTitle>
          <CardDescription>Lucro operacional, margem de contribuição e eficiência por campus</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Performance Consolidada por Unidade (3D)</h3>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={kpiData?.byUnit || []}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D5016" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2D5016" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="unit" stroke="#6b7280" />
                <YAxis yAxisId="left" stroke="#6b7280" tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                <YAxis yAxisId="right" orientation="right" stroke="#D97706" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value, name) => {
                    if (name === 'Receita') return `R$ ${(value / 1000000).toFixed(1)}M`;
                    if (name === 'Margem') return `${value}%`;
                    return value;
                  }}
                />
                <Legend />
                <Area 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="revenue" 
                  fill="url(#colorRevenue)" 
                  stroke="#2D5016"
                  strokeWidth={2}
                  name="Receita"
                />
                <Bar 
                  yAxisId="left"
                  dataKey="students" 
                  fill="#059669" 
                  name="Alunos" 
                  radius={[8, 8, 0, 0]}
                  opacity={0.7}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="margin" 
                  stroke="#D97706" 
                  strokeWidth={3}
                  dot={{ fill: '#D97706', r: 6 }}
                  name="Margem"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Unit Details Table */}
          <div className="overflow-x-auto">
            <h3 className="text-lg font-semibold mb-4">Detalhamento por Campus</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-amber-600">
                  <th className="text-left py-3 px-4">Campus</th>
                  <th className="text-center py-3 px-4">Alunos</th>
                  <th className="text-center py-3 px-4">Receita</th>
                  <th className="text-center py-3 px-4">Margem</th>
                  <th className="text-center py-3 px-4">Performance</th>
                </tr>
              </thead>
              <tbody>
                {kpiData?.byUnit?.map((unit, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-amber-50/30 transition-colors">
                    <td className="py-3 px-4 font-medium">{unit.unit}</td>
                    <td className="text-center py-3 px-4 font-semibold">{unit.students.toLocaleString('pt-BR')}</td>
                    <td className="text-center py-3 px-4">R$ {(unit.revenue / 1000000).toFixed(1)}M</td>
                    <td className="text-center py-3 px-4 gold-accent font-bold">{unit.margin}%</td>
                    <td className="text-center py-3 px-4">
                      <span className={`status-badge ${unit.margin >= 18 ? 'positive' : unit.margin >= 16 ? 'neutral' : 'negative'}`}>
                        {unit.margin >= 18 ? 'Excelente' : unit.margin >= 16 ? 'Bom' : 'Melhorar'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Strategic Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card border-none bg-gradient-to-br from-emerald-50 to-emerald-100/50" data-testid="card-market-position">
          <CardContent className="pt-6">
            <div className="text-center">
              <Shield className="w-12 h-12 mx-auto mb-3 text-emerald-700" />
              <p className="text-sm text-gray-600 mb-2">Posição de Mercado</p>
              <p className="text-4xl font-bold text-emerald-700" style={{ fontFamily: 'Space Grotesk' }}>
                {kpiData?.marketShare}%
              </p>
              <p className="text-xs text-gray-500 mt-2">Market share regional</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-gradient-to-br from-amber-50 to-amber-100/50" data-testid="card-ebitda-margin">
          <CardContent className="pt-6">
            <div className="text-center">
              <DollarSign className="w-12 h-12 mx-auto mb-3 text-amber-600" />
              <p className="text-sm text-gray-600 mb-2">Margem EBITDA</p>
              <p className="text-4xl font-bold neon-glow" style={{ fontFamily: 'Space Grotesk', color: '#D97706' }}>
                {kpiData?.ebitdaMargin}%
              </p>
              <p className="text-xs text-gray-500 mt-2">Rentabilidade operacional</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-gradient-to-br from-orange-50 to-orange-100/50" data-testid="card-operational-efficiency">
          <CardContent className="pt-6">
            <div className="text-center">
              <Target className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <p className="text-sm text-gray-600 mb-2">Eficiência Operacional</p>
              <p className="text-4xl font-bold gold-accent" style={{ fontFamily: 'Space Grotesk' }}>
                {kpiData?.operationalEfficiency}%
              </p>
              <p className="text-xs text-gray-500 mt-2">Performance de processos</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Drill-Down Modal */}
      <DrillDownModal
        open={drillDownModal.open}
        onClose={() => setDrillDownModal({ open: false, data: null })}
        title="Análise Estratégica Completa"
        description="KPIs consolidados e posicionamento competitivo"
      >
        <StrategicDrillDown data={drillDownModal.data} />
      </DrillDownModal>
    </div>
  );
}