import { KPICard } from '@/components/KPICard';
import { DrillDownBarChart } from '@/components/charts/DrillDownBarChart';
import { DrillDownHorizontalBarChart } from '@/components/charts/DrillDownHorizontalBarChart';
import { FilterState, ViewTab } from '@/types/dashboard';
import {
  generateMonthlyAPData,
  generateMonthlyAPBySupplier,
  generateInvoiceList,
  generateTopSuppliersByInvoiceValue,
  generateSupplierByRegion,
  generateAPByInvoiceValue,
  generateInvoiceRangeBySupplier,
} from '@/data/mockData';

interface RiskManagementProps {
  filters: FilterState;
  viewTab: ViewTab;
}

export const RiskManagement = ({ filters }: RiskManagementProps) => {
  const kpis = [
    { label: 'Accounts Payables', value: '$62M', change: '+8%', trend: 'up' as const },
    { label: 'Overdue Payables', value: '$15M', change: '-3%', trend: 'down' as const },
    { label: 'Overdue %', value: '24%', change: '-2%', trend: 'down' as const },
    { label: 'Paid On Time %', value: '84%', change: '+3%', trend: 'up' as const },
  ];

  const handleAPDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateMonthlyAPBySupplier(item.name, filters);
    } else if (level === 1) {
      return generateInvoiceList(item.name, item.month, filters);
    }
    return [];
  };

  const handleSupplierDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateSupplierByRegion(item.name, filters);
    } else if (level === 1) {
      return generateInvoiceList(item.supplier, 'All', filters);
    }
    return [];
  };

  const handleInvoiceValueDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateInvoiceRangeBySupplier(item.name, filters);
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

        <DrillDownHorizontalBarChart
          title="Top 10 Suppliers by Invoice Value"
          data={generateTopSuppliersByInvoiceValue(filters)}
          dataKey="value"
          onDrillDown={handleSupplierDrillDown}
          filters={filters}
        />

        <div className="lg:col-span-2">
          <DrillDownBarChart
            title="Accounts Payables by Invoice Value"
            data={generateAPByInvoiceValue(filters)}
            dataKey="value"
            onDrillDown={handleInvoiceValueDrillDown}
            filters={filters}
          />
        </div>
      </div>
    </div>
  );
};
