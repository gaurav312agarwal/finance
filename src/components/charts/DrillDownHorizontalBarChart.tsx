import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card } from '@/components/ui/card';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ChartDataPoint, FilterState } from '@/types/dashboard';
import { motion } from 'framer-motion';

interface DrillDownHorizontalBarChartProps {
  title: string;
  data: ChartDataPoint[];
  dataKey: string;
  onDrillDown: (item: ChartDataPoint, level: number) => ChartDataPoint[];
  filters: FilterState;
  formatValue?: (value: number) => string;
}

export const DrillDownHorizontalBarChart = ({
  title,
  data,
  dataKey,
  onDrillDown,
  formatValue = (val) => `$${(val / 1000000).toFixed(1)}M`,
}: DrillDownHorizontalBarChartProps) => {
  const [currentData, setCurrentData] = useState(data);
  const [drillLevel, setDrillLevel] = useState(0);
  const [breadcrumbs, setBreadcrumbs] = useState([title]);

  // Update chart when filters change
  useEffect(() => {
    setCurrentData(data);
    setDrillLevel(0);
    setBreadcrumbs([title]);
  }, [data, title]);

  const colors = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 
                  'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

  const handleBarClick = (entry: any) => {
    if (drillLevel < 2) {
      const newData = onDrillDown(entry, drillLevel);
      setCurrentData(newData);
      setDrillLevel(drillLevel + 1);
      setBreadcrumbs([...breadcrumbs, entry.name]);
    }
  };

  const handleBreadcrumbClick = (index: number) => {
    if (index === 0) {
      setCurrentData(data);
      setDrillLevel(0);
      setBreadcrumbs([title]);
    } else {
      setDrillLevel(index);
      setBreadcrumbs(breadcrumbs.slice(0, index + 1));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-6 bg-card border-border">
        <Breadcrumb items={breadcrumbs} onNavigate={handleBreadcrumbClick} />
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {breadcrumbs[breadcrumbs.length - 1]}
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={currentData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              type="number" 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              tickFormatter={formatValue}
            />
            <YAxis 
              type="category"
              dataKey="name" 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              width={120}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.75rem',
                padding: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
              }}
              labelStyle={{ 
                color: 'hsl(var(--foreground))',
                fontWeight: '600',
                marginBottom: '4px',
                fontSize: '14px'
              }}
              itemStyle={{
                color: 'hsl(var(--muted-foreground))',
                fontSize: '13px'
              }}
              formatter={(value: number) => [formatValue(value), dataKey]}
              cursor={{ fill: 'hsl(var(--accent))', opacity: 0.1 }}
            />
            <Bar
              dataKey={dataKey}
              onClick={handleBarClick}
              cursor={drillLevel < 2 ? 'pointer' : 'default'}
              radius={[0, 8, 8, 0]}
            >
              {currentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        {drillLevel < 2 && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Click any bar to drill down
          </p>
        )}
      </Card>
    </motion.div>
  );
};
