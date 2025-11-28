import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertTriangle, TrendingDown, DollarSign, Calendar, Users } from 'lucide-react';

const COLORS = ['#DC2626', '#F59E0B', '#D97706', '#2D5016'];

export default function DefaultDrillDown({ data }) {
  // Evolução temporal da inadimplência
  const defaultEvolution = [
    { month: 'Jan', rate: 16.2, amount: 2100000, recovered: 450000 },
    { month: 'Fev', rate: 17.5, amount: 2300000, recovered: 380000 },
    { month: 'Mar', rate: 18.8, amount: 2450000, recovered: 520000 },
    { month: 'Abr', rate: 19.2, amount: 2550000, recovered: 410000 },
    { month: 'Mai', rate: 18.5, amount: 2500000, recovered: 680000 },
    { month: 'Jun', rate: 17.8, amount: 2350000, recovered: 720000 },
  ];

  // Inadimplência por faixa de atraso
  const defaultByRange = [
    { range: '1-30 dias', count: 520, amount: 800000, percentage: 32, severity: 'low' },
    { range: '31-60 dias', count: 380, amount: 600000, percentage: 24, severity: 'medium' },
    { range: '61-90 dias', count: 285, amount: 450000, percentage: 18, severity: 'high' },
    { range: '91-180 dias', count: 195, amount: 390000, percentage: 15.6, severity: 'critical' },
    { range: '>180 dias', count: 165, amount: 260000, percentage: 10.4, severity: 'critical' },
  ];

  // Perfil dos inadimplentes
  const defaultProfile = [
    { profile: 'Desempregados', count: 425, amount: 680000, percentage: 27.2 },
    { profile: 'Renda Familiar Baixa', count: 385, amount: 615000, percentage: 24.6 },
    { profile: 'Inadimplentes Crônicos', count: 295, amount: 590000, percentage: 18.9 },
    { profile: 'Problemas Pontuais', count: 265, amount: 425000, percentage: 17.0 },
    { profile: 'Outros', count: 195, amount: 190000, percentage: 12.3 },
  ];

  // Efetividade de ações de cobrança
  const recoveryActions = [
    { action: 'SMS/Email Automático', sent: 1250, recovered: 285, rate: 22.8, amount: 450000 },
    { action: 'Ligação Pessoal', sent: 680, recovered: 235, rate: 34.6, amount: 380000 },
    { action: 'Negociação Direta', sent: 320, recovered: 198, rate: 61.9, amount: 820000 },
    { action: 'Acordo Judicial', sent: 85, recovered: 42, rate: 49.4, amount: 520000 },
  ];

  // Análise por segmento
  const defaultBySegment = [
    { segment: 'Graduação Integral', rate: 15.2, amount: 1200000 },
    { segment: 'Graduação Parcial', rate: 22.8, amount: 850000 },
    { segment: 'Pós-Graduação', rate: 12.5, amount: 320000 },
    { segment: 'Cursos Livres', rate: 28.3, amount: 130000 },
  ];

  return (
    <div className="space-y-6">
      {/* KPIs de Inadimplência */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Taxa Inadimplência</p>
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{data?.defaultRate}%</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Valor em Atraso</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  R$ {(data?.totalOverdue / 1000000).toFixed(1)}M
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Alunos Inadimplentes</p>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">1.565</p>
              </div>
              <Users className="w-10 h-10 text-orange-600 dark:text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Recuperado no Mês</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">R$ 720K</p>
              </div>
              <TrendingDown className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Taxa Recuperação</p>
                <p className="text-3xl font-bold gold-accent">28.8%</p>
              </div>
              <Calendar className="w-10 h-10 text-amber-600 dark:text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Evolução Temporal */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Evolução de Inadimplência e Recuperação</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={defaultEvolution}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#DC2626" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#DC2626" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`} />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value, name) => {
                  if (name === 'Taxa (%)') return `${value}%`;
                  return `R$ ${(value / 1000).toFixed(0)}K`;
                }}
              />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="amount"
                stroke="#DC2626"
                fill="url(#colorAmount)"
                name="Valor em Atraso"
                strokeWidth={2}
              />
              <Bar yAxisId="left" dataKey="recovered" fill="#2D5016" name="Recuperado" radius={[8, 8, 0, 0]} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="rate"
                stroke="#F59E0B"
                strokeWidth={3}
                name="Taxa (%)"
                dot={{ fill: '#F59E0B', r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Análise por Faixa de Atraso */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Distribuição por Faixa de Atraso</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={defaultByRange}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.range}: ${entry.percentage}%`}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {defaultByRange.map((entry, index) => (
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
            <div className="mt-4 space-y-2">
              {defaultByRange.map((range, index) => (
                <div key={index} className="p-3 bg-white/50 dark:bg-gray-700/30 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold dark:text-gray-200">{range.range}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      range.severity === 'low' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      range.severity === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      range.severity === 'high' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {range.severity === 'low' ? 'Baixa' : range.severity === 'medium' ? 'Média' : range.severity === 'high' ? 'Alta' : 'Crítica'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>{range.count} alunos</span>
                    <span>R$ {(range.amount / 1000).toFixed(0)}K</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Perfil dos Inadimplentes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={defaultProfile} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis type="number" stroke="#6b7280" tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`} />
                <YAxis type="category" dataKey="profile" stroke="#6b7280" width={150} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => `R$ ${(value / 1000).toFixed(0)}K`}
                />
                <Bar dataKey="amount" fill="#DC2626" name="Valor" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Efetividade de Ações de Cobrança */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Performance de Ações de Recuperação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-red-600 dark:border-red-500">
                  <th className="text-left py-3 px-4 dark:text-gray-200">Ação</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Enviadas</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Recuperadas</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Taxa Sucesso</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Valor Recuperado</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Efetividade</th>
                </tr>
              </thead>
              <tbody>
                {recoveryActions.map((action, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors">
                    <td className="py-3 px-4 font-medium dark:text-gray-200">{action.action}</td>
                    <td className="text-center py-3 px-4 dark:text-gray-300">{action.sent}</td>
                    <td className="text-center py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-400">{action.recovered}</td>
                    <td className="text-center py-3 px-4">
                      <span className="gold-accent font-bold">{action.rate}%</span>
                    </td>
                    <td className="text-center py-3 px-4 font-semibold dark:text-gray-300">
                      R$ {(action.amount / 1000).toFixed(0)}K
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className={`status-badge ${action.rate >= 50 ? 'positive' : action.rate >= 30 ? 'neutral' : 'negative'}`}>
                        {action.rate >= 50 ? 'Alta' : action.rate >= 30 ? 'Média' : 'Baixa'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            {recoveryActions.map((action, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/10 rounded-lg">
                <h4 className="font-semibold text-sm mb-2 dark:text-gray-200">{action.action}</h4>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">{action.rate}%</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">taxa de sucesso</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Inadimplência por Segmento */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Inadimplência por Segmento</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={defaultBySegment}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="segment" stroke="#6b7280" angle={-15} textAnchor="end" height={100} />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value, name) => {
                  if (name === 'Taxa (%)') return `${value}%`;
                  return `R$ ${(value / 1000).toFixed(0)}K`;
                }}
              />
              <Legend />
              <Bar dataKey="rate" fill="#DC2626" name="Taxa (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Ação Recomendada:</strong> Focar esforços de cobrança em Graduação Parcial e Cursos Livres, 
              que apresentam as maiores taxas de inadimplência. Considerar programas de renegociação direcionados.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}