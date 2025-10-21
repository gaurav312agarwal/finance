import { KPICard } from '@/components/KPICard';
import { DrillDownBarChart } from '@/components/charts/DrillDownBarChart';
import { DrillDownComboChart } from '@/components/charts/DrillDownComboChart';
import { DrillDownLineChart } from '@/components/charts/DrillDownLineChart';
import { FilterState, ViewTab } from '@/types/dashboard';
import {
  generateMonthlyAPData,
  generateMonthlyAPBySupplier,
  generateInvoiceList,
  generateInvoiceExceptionData,
  generateExceptionByType,
  generateExceptionInvoiceList,
  generateProcessTimeData,
  generateProcessTimeBySupplier,
  generateInvoicesBySupplier,
} from '@/data/mockData';

interface OperationalEfficiencyProps {
  filters: FilterState;
  viewTab: ViewTab;
}

export const OperationalEfficiency = ({ filters }: OperationalEfficiencyProps) => {
  const kpis = [
    { label: 'Accounts Payables', value: '$62M', change: '+8%', trend: 'up' as const },
    { label: 'Overdue Payables', value: '$15M', change: '-3%', trend: 'down' as const },
    { label: 'Overdue %', value: '24%', change: '-2%', trend: 'down' as const },
    { label: 'Paid On Time %', value: '84%', change: '+3%', trend: 'up' as const },
    { label: 'PO Backed Invoicing %', value: '92%', change: '+1%', trend: 'up' as const },
    { label: 'E-Invoicing %', value: '47%', change: '+5%', trend: 'up' as const },
    { label: 'Total Invoices', value: '9K', change: '+200', trend: 'up' as const },
    { label: 'LPO Potential', value: '$620K', change: '+2%', trend: 'up' as const },
    { label: 'EPD Missed', value: '$189K', change: '-1%', trend: 'down' as const },
    { label: 'LPO Received', value: '$430K', change: '+7%', trend: 'up' as const },
    { label: 'Invoice Exception Rate', value: '27.61%', change: '-1.2%', trend: 'down' as const },
    { label: 'Invoice Process Time', value: '28 days', change: '-2', trend: 'down' as const },
  ];

  const handleAPDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateMonthlyAPBySupplier(item.name, filters);
    } else if (level === 1) {
      return generateInvoiceList(item.name, item.month, filters);
    }
    return [];
  };

  const handleExceptionDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateExceptionByType(item.name, filters);
    } else if (level === 1) {
      return generateExceptionInvoiceList(item.name, item.month, filters);
    }
    return [];
  };

  const handleProcessTimeDrillDown = (item: any, level: number) => {
    if (level === 0) {
      return generateProcessTimeBySupplier(item.name, filters);
    } else if (level === 1) {
      return generateInvoicesBySupplier(item.name, item.month, filters);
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

        <DrillDownComboChart
          title="Invoice Exception by Month"
          data={generateInvoiceExceptionData(filters)}
          barDataKey="exceptions"
          lineDataKey="total"
          onDrillDown={handleExceptionDrillDown}
          filters={filters}
          formatValue={(val) => `${val}`}
        />

        <div className="lg:col-span-2">
          <DrillDownLineChart
            title="Invoice Process Time by Month"
            data={generateProcessTimeData(filters)}
            dataKey="days"
            onDrillDown={handleProcessTimeDrillDown}
            filters={filters}
            formatValue={(val) => `${val} days`}
          />
        </div>
      </div>
    </div>
  );
};
