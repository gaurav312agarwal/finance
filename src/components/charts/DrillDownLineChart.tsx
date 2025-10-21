import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ChartDataPoint, FilterState } from '@/types/dashboard';
import { motion } from 'framer-motion';

interface DrillDownLineChartProps {
  title: string;
  data: ChartDataPoint[];
  dataKey: string;
  onDrillDown: (item: ChartDataPoint, level: number) => ChartDataPoint[];
  filters: FilterState;
  formatValue?: (value: number) => string;
}

export const DrillDownLineChart = ({
  title,
  data,
  dataKey,
  onDrillDown,
  formatValue = (val) => `${val} days`,
}: DrillDownLineChartProps) => {
  const [currentData, setCurrentData] = useState(data);
  const [drillLevel, setDrillLevel] = useState(0);
  const [breadcrumbs, setBreadcrumbs] = useState([title]);

  // Update chart when filters change
  useEffect(() => {
    setCurrentData(data);
    setDrillLevel(0);
    setBreadcrumbs([title]);
  }, [data, title]);

  const handlePointClick = (entry: any) => {
    if (drillLevel < 2 && entry) {
      const newData = onDrillDown(entry.payload, drillLevel);
      setCurrentData(newData);
      setDrillLevel(drillLevel + 1);
      setBreadcrumbs([...breadcrumbs, entry.payload.name]);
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
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={currentData} onClick={handlePointClick}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              tickFormatter={formatValue}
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
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="hsl(var(--chart-2))"
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--chart-2))', r: 5, cursor: drillLevel < 2 ? 'pointer' : 'default' }}
              activeDot={{ r: 7, cursor: drillLevel < 2 ? 'pointer' : 'default' }}
            />
          </LineChart>
        </ResponsiveContainer>
        {drillLevel < 2 && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Click any point to drill down
          </p>
        )}
      </Card>
    </motion.div>
  );
};
