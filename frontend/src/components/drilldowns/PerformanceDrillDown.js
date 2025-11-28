import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area, Cell } from 'recharts';
import { Award, TrendingUp, Users, BookOpen, Star } from 'lucide-react';

const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B', '#DC2626'];

export default function PerformanceDrillDown({ data }) {
  // Notas por período
  const gradesByPeriod = [
    { period: '2023.1', average: 7.2, approval: 86.5, excellence: 15.2 },
    { period: '2023.2', average: 7.5, approval: 88.1, excellence: 17.8 },
    { period: '2024.1', average: 7.6, approval: 88.9, excellence: 18.5 },
    { period: '2024.2', average: 7.8, approval: 89.3, excellence: 19.2 },
    { period: '2025.1', average: 8.0, approval: 90.5, excellence: 21.3 },
  ];

  // Performance detalhada por disciplina
  const detailedDisciplines = [
    { name: 'Cálculo I', average: 6.5, approval: 75.2, dropout: 8.3, difficulty: 4.2, satisfaction: 3.8 },
    { name: 'Física I', average: 7.2, approval: 82.1, dropout: 5.1, difficulty: 3.8, satisfaction: 4.1 },
    { name: 'Programação I', average: 8.3, approval: 91.5, dropout: 2.3, difficulty: 3.2, satisfaction: 4.6 },
    { name: 'Química Geral', average: 7.0, approval: 80.3, dropout: 6.5, difficulty: 3.9, satisfaction: 3.9 },
    { name: 'Álgebra Linear', average: 6.8, approval: 78.9, dropout: 7.2, difficulty: 4.0, satisfaction: 3.7 },
  ];

  // Distribuição de notas
  const gradeDistribution = [
    { range: '0-3', count: 125, percentage: 2.4 },
    { range: '3-5', count: 310, percentage: 6.0 },
    { range: '5-7', count: 1450, percentage: 27.9 },
    { range: '7-9', count: 2680, percentage: 51.5 },
    { range: '9-10', count: 635, percentage: 12.2 },
  ];

  // Performance docente detalhada
  const professorDetails = [
    { name: 'Dr. Silva', rating: 4.5, approval: 92.1, classes: 8, students: 380, experience: 15 },
    { name: 'Dra. Santos', rating: 4.8, approval: 94.3, classes: 6, students: 280, experience: 12 },
    { name: 'Prof. Lima', rating: 4.2, approval: 87.5, classes: 10, students: 485, experience: 8 },
    { name: 'Dra. Costa', rating: 4.6, approval: 91.8, classes: 7, students: 320, experience: 10 },
    { name: 'Prof. Alves', rating: 4.4, approval: 89.7, classes: 9, students: 425, experience: 11 },
  ];

  // Correlação entre variáveis
  const correlationData = detailedDisciplines.map(d => ({
    name: d.name,
    satisfaction: d.satisfaction,
    approval: d.approval,
    difficulty: d.difficulty,
  }));

  // Metodologias de ensino
  const teachingMethods = [
    { method: 'Aulas Expositivas', usage: 85, satisfaction: 3.8, effectiveness: 78 },
    { method: 'Aprendizagem Ativa', usage: 62, satisfaction: 4.5, effectiveness: 88 },
    { method: 'Flipped Classroom', usage: 45, satisfaction: 4.3, effectiveness: 85 },
    { method: 'Estudo de Caso', usage: 58, satisfaction: 4.2, effectiveness: 82 },
    { method: 'Laboratórios Práticos', usage: 70, satisfaction: 4.6, effectiveness: 91 },
  ];

  return (
    <div className="space-y-6">
      {/* KPIs de Performance */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Média Geral</p>
                <p className="text-3xl font-bold gold-accent">{data?.averageGrade}</p>
              </div>
              <Award className="w-10 h-10 text-amber-600 dark:text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Aprovação</p>
                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">{data?.approvalRate}%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Reprovação</p>
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">{data?.disapprovalRate}%</p>
              </div>
              <BookOpen className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Excelência</p>
                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">21.3%</p>
              </div>
              <Star className="w-10 h-10 text-emerald-700 dark:text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Docentes</p>
                <p className="text-3xl font-bold text-amber-600 dark:text-amber-500">156</p>
              </div>
              <Users className="w-10 h-10 text-amber-600 dark:text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Evolução Temporal */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Evolução de Performance Acadêmica</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={gradesByPeriod}>
              <defs>
                <linearGradient id="colorExcellence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D97706" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#D97706" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="period" stroke="#6b7280" />
              <YAxis yAxisId="left" stroke="#6b7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="excellence"
                stroke="#D97706"
                fill="url(#colorExcellence)"
                name="Taxa de Excelência (%)"
                strokeWidth={2}
              />
              <Bar yAxisId="right" dataKey="approval" fill="#2D5016" name="Taxa de Aprovação (%)" radius={[8, 8, 0, 0]} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="average"
                stroke="#059669"
                strokeWidth={3}
                name="Média Geral"
                dot={{ fill: '#059669', r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Análise por Disciplina */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance e Dificuldade */}
        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Análise Multidimensional por Disciplina</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={detailedDisciplines}>
                <PolarGrid stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <PolarAngleAxis dataKey="name" stroke="#6b7280" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
                <Radar
                  name="Taxa Aprovação"
                  dataKey="approval"
                  stroke="#2D5016"
                  fill="#2D5016"
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Radar
                  name="Média"
                  dataKey="average"
                  stroke="#D97706"
                  fill="#D97706"
                  fillOpacity={0.3}
                  strokeWidth={2}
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
          </CardContent>
        </Card>

        {/* Distribuição de Notas */}
        <Card className="glass-card border-none dark:bg-gray-800/50">
          <CardHeader>
            <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Distribuição de Notas Finais</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="range" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value, name, props) => [`${value} alunos (${props.payload.percentage}%)`, 'Quantidade']}
                />
                <Bar dataKey="count" name="Quantidade de Alunos" radius={[8, 8, 0, 0]}>
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Aprovados (≥7)</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">63.7%</p>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Reprovados (&lt;7)</p>
                <p className="text-2xl font-bold text-red-700 dark:text-red-400">36.3%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela Detalhada de Disciplinas */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Detalhamento Completo por Disciplina</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-emerald-700 dark:border-emerald-600">
                  <th className="text-left py-3 px-4 dark:text-gray-200">Disciplina</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Média</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Aprovação</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Desistência</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Dificuldade</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Satisfação</th>
                  <th className="text-center py-3 px-4 dark:text-gray-200">Status</th>
                </tr>
              </thead>
              <tbody>
                {detailedDisciplines.map((disc, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors">
                    <td className="py-3 px-4 font-medium dark:text-gray-200">{disc.name}</td>
                    <td className="text-center py-3 px-4">
                      <span className="gold-accent font-bold">{disc.average.toFixed(1)}</span>
                    </td>
                    <td className="text-center py-3 px-4 font-semibold dark:text-gray-300">{disc.approval}%</td>
                    <td className="text-center py-3 px-4 text-red-600 dark:text-red-400">{disc.dropout}%</td>
                    <td className="text-center py-3 px-4">
                      <div className="flex justify-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.round(disc.difficulty) ? 'text-amber-500 fill-amber-500' : 'text-gray-300 dark:text-gray-600'}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="text-center py-3 px-4">
                      <div className="flex justify-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.round(disc.satisfaction) ? 'text-emerald-600 fill-emerald-600 dark:text-emerald-500 dark:fill-emerald-500' : 'text-gray-300 dark:text-gray-600'}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className={`status-badge ${disc.approval >= 85 ? 'positive' : disc.approval >= 75 ? 'neutral' : 'negative'}`}>
                        {disc.approval >= 85 ? 'Excelente' : disc.approval >= 75 ? 'Bom' : 'Atenção'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Docente */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Ranking de Performance Docente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {professorDetails.map((prof, index) => (
              <div key={index} className="p-4 bg-white/50 dark:bg-gray-700/30 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-lg dark:text-gray-200">{prof.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {prof.experience} anos de experiência • {prof.classes} turmas • {prof.students} alunos
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                      <span className="text-xl font-bold gold-accent">{prof.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-sm text-emerald-700 dark:text-emerald-400 font-semibold">{prof.approval}% aprovação</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-600 to-emerald-500 h-2 rounded-full"
                    style={{ width: `${prof.approval}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Metodologias de Ensino */}
      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Space Grotesk' }}>Efetividade de Metodologias de Ensino</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis type="number" dataKey="satisfaction" name="Satisfação" unit="/5" stroke="#6b7280" />
              <YAxis type="number" dataKey="effectiveness" name="Efetividade" unit="%" stroke="#6b7280" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value, name) => [
                  name === 'satisfaction' ? `${value}/5` : `${value}%`,
                  name === 'satisfaction' ? 'Satisfação' : 'Efetividade'
                ]}
              />
              <Scatter name="Metodologias" data={teachingMethods} fill="#2D5016">
                {teachingMethods.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teachingMethods.map((method, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/10 rounded-lg">
                <h4 className="font-semibold mb-2 dark:text-gray-200">{method.method}</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-600 dark:text-gray-400">Uso: <span className="font-semibold dark:text-gray-300">{method.usage}%</span></p>
                  <p className="text-gray-600 dark:text-gray-400">Satisfação: <span className="font-semibold gold-accent">{method.satisfaction}/5</span></p>
                  <p className="text-gray-600 dark:text-gray-400">Efetividade: <span className="font-semibold text-emerald-700 dark:text-emerald-400">{method.effectiveness}%</span></p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
