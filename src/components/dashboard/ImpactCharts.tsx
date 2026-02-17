import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useTheme } from '@/hooks/use-theme';
// Mock Data - In a real app, this would come from the API
const activityData = [
  { name: 'Jan', recycled: 12, trash: 8 },
  { name: 'Feb', recycled: 19, trash: 6 },
  { name: 'Mar', recycled: 15, trash: 9 },
  { name: 'Apr', recycled: 22, trash: 5 },
  { name: 'May', recycled: 28, trash: 4 },
  { name: 'Jun', recycled: 25, trash: 5 },
];
const scoreData = [
  {
    name: 'Sustainability Score',
    uv: 85,
    fill: '#3E6B45',
  },
];
export function ImpactCharts() {
  const { isDark } = useTheme();
  // Colors based on theme
  const recycledColor = '#3E6B45'; // Primary Green
  const trashColor = isDark ? '#525252' : '#A3A3A3'; // Neutral Gray
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Waste Reduction Chart */}
      <Card className="shadow-soft border-border/50">
        <CardHeader>
          <CardTitle>Waste Reduction Journey</CardTitle>
          <CardDescription>Recycled items vs. General trash over the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activityData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#333' : '#eee'} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDark ? '#aaa' : '#666', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: isDark ? '#aaa' : '#666', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: isDark ? '#333' : '#f5f5f5' }}
                  contentStyle={{ 
                    backgroundColor: isDark ? '#1a1a1a' : '#fff',
                    borderRadius: '12px',
                    border: '1px solid #e5e5e5',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar 
                  dataKey="recycled" 
                  name="Recycled (kg)" 
                  fill={recycledColor} 
                  radius={[4, 4, 0, 0]} 
                  barSize={30}
                />
                <Bar 
                  dataKey="trash" 
                  name="Trash (kg)" 
                  fill={trashColor} 
                  radius={[4, 4, 0, 0]} 
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      {/* Sustainability Score Radial Chart */}
      <Card className="shadow-soft border-border/50">
        <CardHeader>
          <CardTitle>Eco-Score</CardTitle>
          <CardDescription>Your overall sustainability rating based on activity</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center relative">
          <div className="h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="60%" 
                outerRadius="100%" 
                barSize={20} 
                data={scoreData} 
                startAngle={180} 
                endAngle={0}
              >
                <RadialBar
                  label={{ position: 'insideStart', fill: '#fff' }}
                  background
                  dataKey="uv"
                  cornerRadius={10}
                />
                <Legend 
                  iconSize={10} 
                  layout="vertical" 
                  verticalAlign="middle" 
                  wrapperStyle={{
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center'
                  }}
                  content={() => (
                    <div className="text-center">
                      <div className="text-5xl font-bold text-primary">85</div>
                      <div className="text-sm text-muted-foreground mt-1">Excellent</div>
                    </div>
                  )}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-sm text-muted-foreground max-w-xs mt-[-40px]">
            You're in the top 15% of eco-conscious users! Keep recycling to reach 90.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}