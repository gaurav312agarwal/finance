import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card } from '@/components/ui/card';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ChartDataPoint, FilterState } from '@/types/dashboard';
import { motion } from 'framer-motion';

interface DrillDownDonutChartProps {
  title: string;
  data: ChartDataPoint[];
  dataKey: string;
  onDrillDown: (item: ChartDataPoint, level: number) => ChartDataPoint[];
  filters: FilterState;
  formatValue?: (value: number) => string;
}

export const DrillDownDonutChart = ({
  title,
  data,
  dataKey,
  onDrillDown,
  formatValue = (val) => `$${(val / 1000000).toFixed(1)}M`,
}: DrillDownDonutChartProps) => {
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

  const handlePieClick = (entry: any) => {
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
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={currentData}
              dataKey={dataKey}
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              onClick={handlePieClick}
              cursor={drillLevel < 2 ? 'pointer' : 'default'}
            >
              {currentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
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
            <Legend
              wrapperStyle={{ color: 'hsl(var(--foreground))' }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
        {drillLevel < 2 && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Click any segment to drill down
          </p>
        )}
      </Card>
    </motion.div>
  );
};
