import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign, GraduationCap, Briefcase } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B', '#10B981'];

export default function DashboardHome() {
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchKPIs();
  }, []);

  const fetchKPIs = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/strategic/kpis`);
      setKpis(response.data);
    } catch (error) {
      console.error('Error fetching KPIs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-32 rounded-xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <div key={i} className="skeleton h-48 rounded-xl"></div>)}
        </div>
      </div>
    );
  }

  const MetricCard = ({ title, value, subtitle, icon: Icon, trend, color }) => (
    <Card className="dashboard-card glass-card border-none" data-testid={`metric-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className={`w-5 h-5 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="metric-value mb-2">{value}</div>
        <div className="flex items-center gap-2">
          {trend > 0 ? (
            <TrendingUp className="w-4 h-4 text-green-600" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-600" />
          )}
          <span className={`text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {Math.abs(trend)}%
          </span>
          <span className="text-sm text-gray-500">{subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk' }}>
          <span className="gradient-text">Visão Geral</span>
        </h1>
        <p className="text-gray-600">Indicadores estratégicos consolidados da instituição</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Alunos Ativos"
          value={kpis?.activeStudents?.toLocaleString('pt-BR')}
          subtitle="vs trimestre anterior"
          icon={GraduationCap}
          trend={8.5}
          color="text-emerald-700"
        />
        <MetricCard
          title="EBITDA"
          value={`R$ ${(kpis?.ebitda / 1000000).toFixed(1)}M`}
          subtitle="margem"
          icon={DollarSign}
          trend={kpis?.ebitdaMargin}
          color="text-amber-600"
        />
        <MetricCard
          title="NPS"
          value={kpis?.nps}
          subtitle="satisfação"
          icon={Users}
          trend={5.2}
          color="text-emerald-700"
        />
        <MetricCard
          title="Eficiência Operacional"
          value={`${kpis?.operationalEfficiency}%`}
          subtitle="performance"
          icon={Briefcase}
          trend={3.8}
          color="text-amber-600"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance by Unit */}
        <Card className="dashboard-card glass-card border-none" data-testid="chart-performance-by-unit">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Performance por Unidade</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={kpis?.byUnit || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="unit" stroke="#6b7280" />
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
                <Bar dataKey="students" fill="#2D5016" name="Alunos" radius={[8, 8, 0, 0]} />
                <Bar dataKey="margin" fill="#D97706" name="Margem %" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Distribution */}
        <Card className="dashboard-card glass-card border-none" data-testid="chart-revenue-distribution">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Distribuição de Receita</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={kpis?.byUnit || []}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.unit}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {(kpis?.byUnit || []).map((entry, index) => (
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
                  formatter={(value) => `R$ ${(value / 1000000).toFixed(1)}M`}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card border-none bg-gradient-to-br from-emerald-50 to-emerald-100/50" data-testid="stat-market-share">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Market Share</p>
              <p className="text-4xl font-bold text-emerald-700" style={{ fontFamily: 'Space Grotesk' }}>
                {kpis?.marketShare}%
              </p>
              <p className="text-xs text-gray-500 mt-2">Posição regional</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-gradient-to-br from-amber-50 to-amber-100/50" data-testid="stat-quarterly-growth">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Crescimento Trimestral</p>
              <p className="text-4xl font-bold gold-accent" style={{ fontFamily: 'Space Grotesk' }}>
                +{kpis?.quarterlyGrowth}%
              </p>
              <p className="text-xs text-gray-500 mt-2">Expansão acelerada</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-gradient-to-br from-orange-50 to-orange-100/50" data-testid="stat-ebitda-margin">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Margem EBITDA</p>
              <p className="text-4xl font-bold neon-glow" style={{ fontFamily: 'Space Grotesk', color: '#D97706' }}>
                {kpis?.ebitdaMargin}%
              </p>
              <p className="text-xs text-gray-500 mt-2">Rentabilidade sólida</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}