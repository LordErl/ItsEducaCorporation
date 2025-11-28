import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, TrendingDown, Award, Briefcase, DollarSign } from 'lucide-react';

const COLORS = ['#2D5016', '#D97706', '#059669', '#F59E0B'];

export default function HRDrillDown({ data }) {
  const turnoverByDept = [
    { dept: 'Acadêmico', turnover: 10.2, cost: 180000, hires: 28 },
    { dept: 'Administrativo', turnover: 15.8, cost: 95000, hires: 19 },
    { dept: 'Operacional', turnover: 18.5, cost: 48000, hires: 9 },
  ];

  const satisfactionData = [
    { category: 'Remuneração', score: 3.8 },
    { category: 'Benefícios', score: 4.2 },
    { category: 'Ambiente', score: 4.5 },
    { category: 'Liderança', score: 4.1 },
    { category: 'Carreira', score: 3.6 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Colaboradores</p>
            <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">{data?.totalEmployees}</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Turnover</p>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{data?.turnoverRate}%</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Custo Médio</p>
            <p className="text-2xl font-bold gold-accent">R$ {data?.averageCost?.toLocaleString('pt-BR')}</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Satisfação</p>
            <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">4.1/5</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle>Turnover por Departamento</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={turnoverByDept}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dept" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="turnover" fill="#DC2626" name="Turnover (%)" />
              <Bar dataKey="hires" fill="#2D5016" name="Contratações" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle>Pesquisa de Satisfação</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={satisfactionData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis domain={[0, 5]} />
              <Radar dataKey="score" stroke="#2D5016" fill="#2D5016" fillOpacity={0.6} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
