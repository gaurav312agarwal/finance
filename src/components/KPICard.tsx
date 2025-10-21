import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface KPICardProps {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  delay?: number;
}

export const KPICard = ({ label, value, change, trend, delay = 0 }: KPICardProps) => {
  const getTrendIcon = () => {
    if (!trend) return null;
    
    const iconClass = "w-4 h-4";
    if (trend === 'up') return <ArrowUp className={iconClass} />;
    if (trend === 'down') return <ArrowDown className={iconClass} />;
    return <Minus className={iconClass} />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-primary';
    if (trend === 'down') return 'text-destructive';
    return 'text-muted-foreground';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="p-4 bg-card border-border hover:border-primary/50 transition-colors">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            {change && (
              <div className={`flex items-center gap-1 text-sm font-medium ${getTrendColor()}`}>
                {getTrendIcon()}
                <span>{change}</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
