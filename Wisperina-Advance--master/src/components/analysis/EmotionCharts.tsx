import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAnalysis } from '@/contexts/AnalysisContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { getEmotionColor, getEmotionLabel } from '@/lib/emotionUtils';

export function EmotionCharts() {
  const { currentAnalysis } = useAnalysis();

  if (!currentAnalysis) {
    return null;
  }

  const overallData = currentAnalysis.emotionStats.map((stat) => ({
    name: getEmotionLabel(stat.emotion),
    value: stat.count,
    percentage: stat.percentage,
    color: getEmotionColor(stat.emotion),
  }));

  return (
    <Card className="border-2 glow-border h-full">
      <CardHeader>
        <CardTitle className="glow-text">Emotion Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overall" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="speakers">By Speaker</TabsTrigger>
          </TabsList>

          <TabsContent value="overall" className="space-y-4">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={overallData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name.split(' ')[1]}: ${percentage.toFixed(1)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {overallData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.125rem',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {overallData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{item.value}</span>
                    <span className="font-mono">{item.percentage.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="speakers" className="space-y-4">
            {currentAnalysis.speakerEmotionStats.map((speakerStat) => {
              const speakerData = speakerStat.emotions
                .filter((e) => e.count > 0)
                .map((stat) => ({
                  name: getEmotionLabel(stat.emotion).split(' ')[1],
                  value: stat.count,
                  color: getEmotionColor(stat.emotion),
                }));

              return (
                <div key={speakerStat.speaker} className="space-y-2">
                  <h4 className="font-bold text-sm">{speakerStat.speaker}</h4>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={speakerData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="name"
                          stroke="hsl(var(--foreground))"
                          style={{ fontSize: '12px' }}
                        />
                        <YAxis
                          stroke="hsl(var(--foreground))"
                          style={{ fontSize: '12px' }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '0.125rem',
                          }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                          {speakerData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
