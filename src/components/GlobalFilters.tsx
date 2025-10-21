import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { FilterState } from '@/types/dashboard';
import { getFilterOptions } from '@/data/mockData';
import { motion } from 'framer-motion';

interface GlobalFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
}

export const GlobalFilters = ({ filters, onFilterChange }: GlobalFiltersProps) => {
  const options = getFilterOptions();

  const filterConfig = [
    { key: 'year' as keyof FilterState, label: 'Year', options: options.years },
    { key: 'quarter' as keyof FilterState, label: 'Quarter', options: options.quarters },
    { key: 'month' as keyof FilterState, label: 'Month', options: options.months },
    { key: 'supplier' as keyof FilterState, label: 'Supplier', options: options.suppliers },
    { key: 'deliveryMethod' as keyof FilterState, label: 'Delivery', options: options.deliveryMethods },
    { key: 'pricingBucket' as keyof FilterState, label: 'Price Range', options: options.pricingBuckets },
    { key: 'pricingRegion' as keyof FilterState, label: 'Region', options: options.pricingRegions },
  ];

  const handleClear = () => {
    const keys: (keyof FilterState)[] = [
      'year',
      'quarter',
      'month',
      'supplier',
      'deliveryMethod',
      'poNumber',
      'pricingBucket',
      'pricingRegion',
    ];
    keys.forEach((key) => onFilterChange(key, 'All'));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-card border border-border rounded-lg p-4 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-medium text-muted-foreground">Filters</div>
        <Button variant="outline" size="sm" onClick={handleClear}>
          Clear Filters
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {filterConfig.map((filter, index) => (
          <motion.div
            key={filter.key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <label className="text-xs text-muted-foreground mb-2 block font-medium">
              {filter.label}
            </label>
            <Select
              value={filters[filter.key]}
              onValueChange={(value) => onFilterChange(filter.key, value)}
            >
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border z-50">
                {filter.options.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
