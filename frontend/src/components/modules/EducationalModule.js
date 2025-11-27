import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GraduationCap, TrendingDown, Award, Users, Maximize2 } from 'lucide-react';
import DrillDownModal from '@/components/DrillDownModal';
import RetentionDrillDown from '@/components/drilldowns/RetentionDrillDown';
import PerformanceDrillDown from '@/components/drilldowns/PerformanceDrillDown';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B', '#DC2626'];

export default function EducationalModule() {
  const [retentionData, setRetentionData] = useState(null);
  const [performanceData, setPerformanceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [drillDownModal, setDrillDownModal] = useState({ open: false, type: null, data: null });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [retention, performance] = await Promise.all([
        axios.get(`${API}/dashboard/educational/retention`),
        axios.get(`${API}/dashboard/educational/performance`)
      ]);
      setRetentionData(retention.data);
      setPerformanceData(performance.data);
    } catch (error) {
      console.error('Error fetching educational data:', error);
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
          <GraduationCap className="w-10 h-10 text-emerald-700" />
          <span className="gradient-text">Módulo Educacional</span>
        </h1>
        <p className="text-gray-600">Retenção, qualidade acadêmica e eficiência operacional</p>
      </div>

      {/* KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="dashboard-card glass-card border-none" data-testid="kpi-evasion-rate">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Taxa de Evasão</p>
                <p className="text-3xl font-bold text-red-600">{retentionData?.evasionRate}%</p>
              </div>
              <TrendingDown className="w-10 h-10 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-retention-rate">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Taxa de Retenção</p>
                <p className="text-3xl font-bold text-emerald-700">{retentionData?.retentionRate}%</p>
              </div>
              <Users className="w-10 h-10 text-emerald-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-approval-rate">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Taxa de Aprovação</p>
                <p className="text-3xl font-bold gold-accent">{performanceData?.approvalRate}%</p>
              </div>
              <Award className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card glass-card border-none" data-testid="kpi-average-grade">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="metric-label">Média Geral</p>
                <p className="text-3xl font-bold neon-glow" style={{ color: '#D97706' }}>{performanceData?.averageGrade}</p>
              </div>
              <GraduationCap className="w-10 h-10 text-amber-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Retention Dashboard */}
      <Card 
        className="dashboard-card glass-card border-none cursor-pointer hover:shadow-2xl transition-all" 
        data-testid="dashboard-retention"
        onClick={() => setDrillDownModal({ open: true, type: 'retention', data: retentionData })}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Relatório de Retenção e Evasão de Alunos</CardTitle>
              <CardDescription>Análise detalhada por curso, unidade e período</CardDescription>
            </div>
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Evasion by Course */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Evasão por Curso</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={retentionData?.byCourse || []} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" stroke="#6b7280" />
                  <YAxis type="category" dataKey="course" stroke="#6b7280" width={100} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => `${value}%`}
                  />
                  <Bar dataKey="evasion" fill="#DC2626" radius={[0, 8, 8, 0]} name="Taxa de Evasão (%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Reasons for Cancellation */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Causas de Cancelamento</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={retentionData?.reasons || []}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={(entry) => `${entry.reason}: ${entry.percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {(retentionData?.reasons || []).map((entry, index) => (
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
                    formatter={(value) => `${value}%`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Period Trend */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Tendência por Período</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={retentionData?.byPeriod || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="period" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => `${value}%`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#2D5016" 
                  strokeWidth={3} 
                  name="Taxa de Evasão (%)" 
                  dot={{ fill: '#2D5016', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Academic Performance Dashboard */}
      <Card 
        className="dashboard-card glass-card border-none cursor-pointer hover:shadow-2xl transition-all" 
        data-testid="dashboard-performance"
        onClick={() => setDrillDownModal({ open: true, type: 'performance', data: performanceData })}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Painel de Desempenho Acadêmico</CardTitle>
              <CardDescription>Médias por disciplina e desempenho docente</CardDescription>
            </div>
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-emerald-700 dark:hover:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance by Discipline */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Desempenho por Disciplina</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData?.byDiscipline || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="discipline" stroke="#6b7280" angle={-45} textAnchor="end" height={80} />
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
                  <Bar dataKey="average" fill="#2D5016" name="Média" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="approval" fill="#D97706" name="Taxa Aprovação (%)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Professor Performance - 3D Radar Chart */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Desempenho Docente (Visualização 3D)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={performanceData?.professorPerformance || []}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="professor" stroke="#6b7280" />
                  <PolarRadiusAxis angle={90} domain={[0, 5]} stroke="#6b7280" />
                  <Radar 
                    name="Avaliação" 
                    dataKey="rating" 
                    stroke="#2D5016" 
                    fill="#2D5016" 
                    fillOpacity={0.6} 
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
          </div>

          {/* Professor Details Table */}
          <div className="mt-6 overflow-x-auto">
            <h3 className="text-lg font-semibold mb-4">Detalhamento Docente</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-emerald-700">
                  <th className="text-left py-3 px-4">Professor</th>
                  <th className="text-center py-3 px-4">Avaliação</th>
                  <th className="text-center py-3 px-4">Taxa de Aprovação</th>
                  <th className="text-center py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {performanceData?.professorPerformance?.map((prof, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-emerald-50/30 transition-colors">
                    <td className="py-3 px-4 font-medium">{prof.professor}</td>
                    <td className="text-center py-3 px-4">
                      <span className="gold-accent font-bold">{prof.rating.toFixed(1)}</span>/5.0
                    </td>
                    <td className="text-center py-3 px-4 font-semibold">{prof.approval}%</td>
                    <td className="text-center py-3 px-4">
                      <span className={`status-badge ${prof.approval >= 90 ? 'positive' : prof.approval >= 80 ? 'neutral' : 'negative'}`}>
                        {prof.approval >= 90 ? 'Excelente' : prof.approval >= 80 ? 'Bom' : 'Atenção'}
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
        open={drillDownModal.open && drillDownModal.type === 'retention'}
        onClose={() => setDrillDownModal({ open: false, type: null, data: null })}
        title="Análise Completa de Retenção e Evasão"
        description="Visão detalhada com múltiplas dimensões e análise temporal"
      >
        <RetentionDrillDown data={drillDownModal.data} />
      </DrillDownModal>

      <DrillDownModal
        open={drillDownModal.open && drillDownModal.type === 'performance'}
        onClose={() => setDrillDownModal({ open: false, type: null, data: null })}
        title="Análise Completa de Desempenho Acadêmico"
        description="Performance detalhada por disciplina, docente e metodologia"
      >
        <PerformanceDrillDown data={drillDownModal.data} />
      </DrillDownModal>
    </div>
  );
}