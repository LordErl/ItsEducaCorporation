import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, TrendingUp, Calendar, Target, AlertCircle } from 'lucide-react';

const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B'];

export default function RevenueDrillDown({ data }) {
  // Evolução mensal detalhada
  const monthlyRevenue = [
    { month: 'Jan', revenue: 7800000, budgeted: 8000000, growth: -2.5, students: 5050 },
    { month: 'Fev', revenue: 8200000, budgeted: 8000000, growth: 5.1, students: 5100 },
    { month: 'Mar', revenue: 8500000, budgeted: 8500000, growth: 3.7, students: 5150 },
    { month: 'Abr', revenue: 8300000, budgeted: 8500000, growth: -2.4, students: 5120 },
    { month: 'Mai', revenue: 8700000, budgeted: 8500000, growth: 4.8, students: 5200 },
    { month: 'Jun', revenue: 8900000, budgeted: 8500000, growth: 2.3, students: 5200 },
  ];

  // Receita por unidade
  const revenueByUnit = [
    { unit: 'Campus Norte', revenue: 38000000, students: 2100, ticketMedio: 18095, growth: 8.5 },
    { unit: 'Campus Sul', revenue: 32000000, students: 1800, ticketMedio: 17778, growth: 6.2 },
    { unit: 'Campus Centro', revenue: 25000000, students: 1300, ticketMedio: 19231, growth: 5.8 },
  ];

  // Receita por curso
  const revenueByCourse = [
    { course: 'Medicina', revenue: 28500000, students: 450, ticketMedio: 63333, margin: 25.3 },
    { course: 'Engenharia', revenue: 22800000, students: 1200, ticketMedio: 19000, margin: 18.7 },
    { course: 'Direito', revenue: 18200000, students: 980, ticketMedio: 18571, margin: 21.2 },
    { course: 'Administração', revenue: 14500000, students: 850, ticketMedio: 17059, margin: 19.5 },
    { course: 'Tecnologia', revenue: 11000000, students: 720, ticketMedio: 15278, margin: 22.8 },
  ];

  // Receita por tipo de modalidade
  const revenueByModality = [
    { modality: 'Presencial', revenue: 68000000, percentage: 71.6, students: 3800 },
    { modality: 'Híbrido', revenue: 18000000, percentage: 18.9, students: 950 },
    { modality: 'EAD', revenue: 9000000, percentage: 9.5, students: 450 },
  ];

  // Projeção vs Real
  const projectionData = [
    { month: 'Jul', projected: 8800000, real: 8650000, variance: -1.7 },
    { month: 'Ago', projected: 9000000, real: 8900000, variance: -1.1 },
    { month: 'Set', projected: 9200000, real: 9350000, variance: 1.6 },
    { month: 'Out', projected: 9500000, real: 9600000, variance: 1.1 },
    { month: 'Nov', projected: 9800000, real: null, variance: null },
    { month: 'Dez', projected: 10200000, real: null, variance: null },
  ];

  return (
    <div className="space-y-6">
      {/* KPIs de Receita */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Receita Mensal</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  R$ {(data?.monthlyRevenue / 1000000).toFixed(1)}M
                </p>
              </div>
              <DollarSign className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Receita Anual</p>
                <p className="text-2xl font-bold gold-accent">
                  R$ {(data?.yearlyRevenue / 1000000).toFixed(0)}M
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-amber-600 dark:text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ticket Médio</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">R$ 18.269</p>
              </div>
              <Target className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Crescimento</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">+8.5%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Variação Orçado</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{data?.variance}%</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Evolução Mensal Detalhada */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Evolução Mensal de Receita</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D5016" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#2D5016" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value, name) => {
                  if (name === 'Realizado' || name === 'Orçado') return `R$ ${(value / 1000000).toFixed(2)}M`;
                  if (name === 'Crescimento') return `${value}%`;
                  return value;
                }}
              />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="revenue"
                stroke="#2D5016"
                fill="url(#colorRevenue)"
                name="Realizado"
                strokeWidth={3}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="budgeted"
                stroke="#D97706"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Orçado"
                dot={{ fill: '#D97706', r: 4 }}
              />
              <Bar yAxisId="right" dataKey="growth" fill="#059669" name="Crescimento (%)" opacity={0.6} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Análise por Unidade */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Receita por Unidade</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueByUnit}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="unit" stroke="#6b7280" angle={-15} textAnchor="end" height={80} />
                <YAxis stroke="#6b7280" tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => `R$ ${(value / 1000000).toFixed(1)}M`}
                />
                <Bar dataKey="revenue" fill="#2D5016" name="Receita" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {revenueByUnit.map((unit, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-700/30 rounded-lg">
                  <span className="font-medium dark:text-gray-200">{unit.unit}</span>
                  <div className="flex gap-4 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Ticket: <span className="font-semibold gold-accent">R$ {unit.ticketMedio.toLocaleString('pt-BR')}</span></span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">+{unit.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Receita por Modalidade</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={revenueByModality}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.modality}: ${entry.percentage}%`}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {revenueByModality.map((entry, index) => (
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
            <div className="mt-4 space-y-2">
              {revenueByModality.map((mod, index) => (
                <div key={index} className="p-3 bg-white/50 dark:bg-gray-700/30 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold dark:text-gray-200">{mod.modality}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{mod.students} alunos</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Receita por Curso */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Performance por Curso</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-emerald-700 dark:border-emerald-600">
                  <th className="text-left py-3 px-4 dark:text-gray-200">Curso</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Receita</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Alunos</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Ticket Médio</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Margem</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Status</th>
                </tr>
              </thead>
              <tbody>
                {revenueByCourse.map((course, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors">
                    <td className="py-3 px-4 font-medium dark:text-gray-200">{course.course}</td>
                    <td className="text-center py-3 px-4">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        R$ {(course.revenue / 1000000).toFixed(1)}M
                      </span>
                    </td>
                    <td className="text-center py-3 px-4 dark:text-gray-300">{course.students}</td>
                    <td className="text-center py-3 px-4">
                      <span className="gold-accent font-bold">R$ {course.ticketMedio.toLocaleString('pt-BR')}</span>
                    </td>
                    <td className="text-center py-3 px-4 font-semibold dark:text-gray-300">{course.margin}%</td>
                    <td className="text-center py-3 px-4">
                      <span className={`status-badge ${course.margin >= 22 ? 'positive' : course.margin >= 18 ? 'neutral' : 'negative'}`}>
                        {course.margin >= 22 ? 'Excelente' : course.margin >= 18 ? 'Bom' : 'Atenção'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Projeção Futura */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Projeção vs Realizado</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value) => value ? `R$ ${(value / 1000000).toFixed(2)}M` : 'N/A'}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="projected"
                stroke="#D97706"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Projetado"
                dot={{ fill: '#D97706', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="real"
                stroke="#2D5016"
                strokeWidth={3}
                name="Realizado"
                dot={{ fill: '#2D5016', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Projeção:</strong> Com base na tendência atual, espera-se atingir R$ 10.2M em dezembro, 
              representando um crescimento de 7.2% em relação ao mesmo período do ano anterior.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
