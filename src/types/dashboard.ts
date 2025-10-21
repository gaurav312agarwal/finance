export interface FilterState {
  year: string;
  quarter: string;
  month: string;
  supplier: string;
  deliveryMethod: string;
  poNumber: string;
  pricingBucket: string;
  pricingRegion: string;
}

export interface KPIData {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface ChartDataPoint {
  name: string;
  value?: number;
  [key: string]: any;
}

export interface DrillDownLevel {
  level: number;
  title: string;
  data: ChartDataPoint[];
  parent?: string;
}

export type DashboardTab = 'strategic' | 'operational' | 'risk';
export type ViewTab = 'overview' | 'detailed';
