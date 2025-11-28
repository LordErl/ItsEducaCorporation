import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ComposedChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Target, TrendingUp, Award, Users } from 'lucide-react';

export default function StrategicDrillDown({ data }) {
  const kpiEvolution = [
    { month: 'Jan', students: 4950, ebitda: 13.2, nps: 68 },
    { month: 'Fev', students: 5020, ebitda: 14.1, nps: 70 },
    { month: 'Mar', students: 5080, ebitda: 14.8, nps: 71 },
    { month: 'Abr', students: 5120, ebitda: 15.2, nps: 72 },
    { month: 'Mai', students: 5200, ebitda: 15.5, nps: 72 },
  ];

  const competitivePosition = [
    { metric: 'Qualidade', nossa: 85, mercado: 78 },
    { metric: 'Preço', nossa: 72, mercado: 80 },
    { metric: 'Inovação', nossa: 88, mercado: 75 },
    { metric: 'Infraestrutura', nossa: 82, mercado: 79 },
    { metric: 'Docentes', nossa: 90, mercado: 82 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Alunos Ativos</p>
            <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">
              {data?.activeStudents?.toLocaleString('pt-BR')}
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">EBITDA</p>
            <p className="text-2xl font-bold gold-accent">R$ {(data?.ebitda / 1000000).toFixed(1)}M</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">NPS</p>
            <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">{data?.nps}</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-none">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Market Share</p>
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-500">{data?.marketShare}%</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle>Evolução de KPIs Estratégicos</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={kpiEvolution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Area yAxisId="left" dataKey="students" fill="#2D5016" stroke="#2D5016" fillOpacity={0.3} name="Alunos" />
              <Bar yAxisId="right" dataKey="ebitda" fill="#D97706" name="EBITDA (%)" />
              <Line yAxisId="right" dataKey="nps" stroke="#059669" strokeWidth={3} name="NPS" />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="glass-card border-none dark:bg-gray-800/50">
        <CardHeader>
          <CardTitle>Posicionamento Competitivo</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={competitivePosition}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar dataKey="nossa" stroke="#2D5016" fill="#2D5016" fillOpacity={0.6} name="UNICEPLAC" />
              <Radar dataKey="mercado" stroke="#D97706" fill="#D97706" fillOpacity={0.3} name="Mercado" />
              <Tooltip />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
