import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import { TrendingDown, TrendingUp, Users, AlertTriangle, CheckCircle } from 'lucide-react';

const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B', '#DC2626'];

export default function RetentionDrillDown({ data }) {
  // Dados temporais detalhados
  const historicalData = [
    { period: '2023.1', retention: 82.1, evasion: 17.9, target: 85 },
    { period: '2023.2', retention: 83.5, evasion: 16.5, target: 85 },
    { period: '2024.1', retention: 85.8, evasion: 14.2, target: 85 },
    { period: '2024.2', retention: 84.5, evasion: 15.5, target: 85 },
    { period: '2025.1', retention: 86.2, evasion: 13.8, target: 85 },
  ];

  // Análise por turno
  const byShift = [
    { shift: 'Matutino', retention: 87.3, evasion: 12.7, students: 1850 },
    { shift: 'Vespertino', retention: 84.1, evasion: 15.9, students: 1200 },
    { shift: 'Noturno', retention: 82.5, evasion: 17.5, students: 2150 },
  ];

  // Análise por faixa etária
  const byAge = [
    { age: '17-20', retention: 81.2, evasion: 18.8 },
    { age: '21-25', retention: 86.5, evasion: 13.5 },
    { age: '26-30', retention: 88.3, evasion: 11.7 },
    { age: '31-40', retention: 90.1, evasion: 9.9 },
    { age: '40+', retention: 92.5, evasion: 7.5 },
  ];

  // Razões detalhadas de evasão
  const detailedReasons = [
    { reason: 'Dificuldade Financeira', count: 342, percentage: 45, severity: 'high' },
    { reason: 'Desempenho Acadêmico', count: 190, percentage: 25, severity: 'medium' },
    { reason: 'Mudança de Cidade', count: 114, percentage: 15, severity: 'low' },
    { reason: 'Problemas Pessoais', count: 68, percentage: 9, severity: 'medium' },
    { reason: 'Outros', count: 46, percentage: 6, severity: 'low' },
  ];

  // Intervenções e resultados
  const interventions = [
    { name: 'Programa de Bolsas', before: 22.5, after: 18.3, improvement: 18.7 },
    { name: 'Tutoria Acadêmica', before: 19.8, after: 15.2, improvement: 23.2 },
    { name: 'Flexibilização de Pagamento', before: 21.2, after: 17.8, improvement: 16.0 },
  ];

  return (
    <div className="space-y-6">
      {/* KPIs de Retenção */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Taxa de Retenção</p>
                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">{data?.retentionRate}%</p>
              </div>
              <CheckCircle className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Taxa de Evasão</p>
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{data?.evasionRate}%</p>
              </div>
              <TrendingDown className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Meta Institucional</p>
                <p className="text-3xl font-bold gold-accent">85%</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-amber-600 dark:text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Alunos em Risco</p>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">287</p>
              </div>
              <Users className="w-10 h-10 text-orange-600 dark:text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Análise Temporal Histórica */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Evolução Histórica de Retenção</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={historicalData}>
              <defs>
                <linearGradient id="colorRetention" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D5016" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#2D5016" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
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
              <Area 
                type="monotone" 
                dataKey="retention" 
                stroke="#2D5016" 
                fill="url(#colorRetention)" 
                name="Taxa de Retenção (%)"
                strokeWidth={3}
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#D97706" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Meta (%)"
                dot={false}
              />
              <Bar dataKey="evasion" fill="#DC2626" name="Taxa de Evasão (%)" opacity={0.6} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Análise Multi-dimensional */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Por Turno */}
        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Retenção por Turno</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={byShift} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis type="category" dataKey="shift" stroke="#6b7280" width={100} />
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
                <Bar dataKey="retention" fill="#2D5016" name="Retenção (%)" radius={[0, 8, 8, 0]} />
                <Bar dataKey="evasion" fill="#DC2626" name="Evasão (%)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {byShift.map((shift, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-700/30 rounded-lg">
                  <span className="font-medium dark:text-gray-200">{shift.shift}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{shift.students} alunos</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Por Faixa Etária */}
        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Retenção por Faixa Etária</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={byAge}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="age" stroke="#6b7280" />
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
                  dataKey="retention" 
                  stroke="#2D5016" 
                  strokeWidth={3}
                  name="Taxa de Retenção (%)"
                  dot={{ fill: '#2D5016', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Insight:</strong> Alunos mais maduros (26+) apresentam maior taxa de retenção, 
                indicando maior comprometimento com o curso.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Razões Detalhadas de Evasão */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Análise Detalhada de Causas de Evasão</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={detailedReasons}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.percentage}%`}
                    outerRadius={100}
                    innerRadius={60}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {detailedReasons.map((entry, index) => (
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
                    formatter={(value, name, props) => [`${value}% (${props.payload.count} alunos)`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {detailedReasons.map((reason, index) => (
                <div key={index} className="p-4 bg-white/50 dark:bg-gray-700/30 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold dark:text-gray-200">{reason.reason}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      reason.severity === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      reason.severity === 'medium' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    }`}>
                      {reason.severity === 'high' ? 'Alta' : reason.severity === 'medium' ? 'Média' : 'Baixa'} Prioridade
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>{reason.count} alunos</span>
                    <span>{reason.percentage}% do total</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Efetividade de Intervenções */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Impacto de Programas de Retenção</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={interventions}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="name" stroke="#6b7280" angle={-15} textAnchor="end" height={100} />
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
              <Bar dataKey="before" fill="#DC2626" name="Evasão Antes (%)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="after" fill="#2D5016" name="Evasão Depois (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {interventions.map((intervention, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/10 rounded-lg">
                <h4 className="font-semibold mb-2 dark:text-gray-200">{intervention.name}</h4>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                  <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    {intervention.improvement.toFixed(1)}%
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">de melhoria</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
