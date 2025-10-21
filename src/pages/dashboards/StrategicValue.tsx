import { KPICard } from '@/components/KPICard';
import { DrillDownBarChart } from '@/components/charts/DrillDownBarChart';
import { DrillDownDonutChart } from '@/components/charts/DrillDownDonutChart';
import { DrillDownHorizontalBarChart } from '@/components/charts/DrillDownHorizontalBarChart';
import { FilterState, ViewTab } from '@/types/dashboard';
import { motion } from 'framer-motion';
import {
  generateMonthlyAPData,
  generateMonthlyAPBySupplier,
  generateInvoiceList,
  generateContractUtilization,
  generateContractByDepartment,
  generateContractList,
  generateTopSuppliers,
  generateSupplierMonthlyTrend,
  generateAPByPricingBucket,
  generatePricingBucketBySupplier,
} from '@/data/mockData';

interface StrategicValueProps {
  filters: FilterState;
  viewTab: ViewTab;
}

export const StrategicValue = ({ filters }: StrategicValueProps) => {
  const kpis = [
    { label: 'Accounts Payables', value: '$62M', change: '+8%', trend: 'up' as const },
    { label: 'Overdue Payables', value: '$15M', change: '-3%', trend: 'down' as const },
    { label: 'Spend Under Management', value: '$8M', change: '+12%', trend: 'up' as const },
    { label: 'Contracts Executed', value: '467', change: '+24', trend: 'up' as const },
    { label: 'Contract Spend', value: '$40M', change: '+5%', trend: 'up' as const },
    { label: 'LPO Potential', value: '$620K', change: '+2%', trend: 'up' as const },
    { label: 'EPD Invoiced', value: '$189K', change: '-1%', trend: 'down' as const },
    { label: 'LPO Received', value: '$430K', change: '+7%', trend: 'up' as const },
  ];

  const handleAPDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateMonthlyAPBySupplier(item.name, filters);
    } else if (level === 1) {
      return generateInvoiceList(item.name, item.month, filters);
    }
    return [];
  };

  const handleContractDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateContractByDepartment(item.name, filters);
    } else if (level === 1) {
      return generateContractList(item.name, item.category, filters);
    }
    return [];
  };

  const handleSupplierDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateSupplierMonthlyTrend(item.name, filters);
    } else if (level === 1) {
      return generateInvoiceList(item.supplier, item.name, filters);
    }
    return [];
  };

  const handleBucketDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generatePricingBucketBySupplier(item.name, filters);
    } else if (level === 1) {
      return generateInvoiceList(item.name, 'All', filters);
    }
    return [];
  };

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <KPICard key={kpi.label} {...kpi} delay={index * 0.05} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DrillDownBarChart
          title="Accounts Payables Month on Month"
          data={generateMonthlyAPData(filters)}
          dataKey="value"
          onDrillDown={handleAPDrillDown}
          filters={filters}
        />

        <DrillDownDonutChart
          title="Contract Utilization Rate"
          data={generateContractUtilization(filters)}
          dataKey="value"
          onDrillDown={handleContractDrillDown}
          filters={filters}
        />

        <DrillDownHorizontalBarChart
          title="Top 10 Suppliers by Total Amount"
          data={generateTopSuppliers(filters)}
          dataKey="value"
          onDrillDown={handleSupplierDrillDown}
          filters={filters}
        />

        <DrillDownBarChart
          title="Accounts Payables by Pricing Bucket"
          data={generateAPByPricingBucket(filters)}
          dataKey="value"
          onDrillDown={handleBucketDrillDown}
          filters={filters}
        />
      </div>
    </div>
  );
};
