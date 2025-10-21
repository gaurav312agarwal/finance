import { FilterState, ChartDataPoint } from '@/types/dashboard';

const suppliers = [
  'Acme Corp', 'TechSupply Inc', 'Global Parts Ltd', 'MegaVendor Co',
  'Premier Goods', 'Elite Services', 'Superior Materials', 'Prime Distributors',
  'Apex Suppliers', 'Zenith Trading', 'Pinnacle Resources', 'Summit Industries'
];

const deliveryMethods = ['Standard', 'Express', 'Overnight', 'International'];
const pricingBuckets = ['<2000', '2000-5000', '5000-10000', '10000-20000', '>20000'];
const pricingRegions = ['North America', 'Europe', 'Asia Pacific', 'Latin America'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const getRandomValue = (min: number, max: number) => 
  Math.floor(Math.random() * (max - min + 1)) + min;

const getFilteredMultiplier = (filters: FilterState): number => {
  let multiplier = 1;
  
  // Year impact - significant change
  if (filters.year === '2024') multiplier *= 1.2;
  if (filters.year === '2023') multiplier *= 0.85;
  if (filters.year === '2022') multiplier *= 0.65;
  
  // Quarter impact
  if (filters.quarter === 'Q1') multiplier *= 0.75;
  if (filters.quarter === 'Q2') multiplier *= 0.95;
  if (filters.quarter === 'Q3') multiplier *= 1.1;
  if (filters.quarter === 'Q4') multiplier *= 1.3;
  
  // Month impact - vary by month
  const monthIndex = months.indexOf(filters.month);
  if (monthIndex >= 0) multiplier *= (0.4 + (monthIndex / 12) * 0.8);
  
  // Supplier impact - dramatic differences
  if (filters.supplier !== 'All') multiplier *= 0.25;
  
  // Delivery method impact
  if (filters.deliveryMethod === 'Standard') multiplier *= 1.1;
  if (filters.deliveryMethod === 'Express') multiplier *= 0.85;
  if (filters.deliveryMethod === 'Overnight') multiplier *= 0.6;
  if (filters.deliveryMethod === 'International') multiplier *= 0.7;
  
  // Pricing bucket impact
  if (filters.pricingBucket === '<2000') multiplier *= 0.5;
  if (filters.pricingBucket === '2000-5000') multiplier *= 0.75;
  if (filters.pricingBucket === '5000-10000') multiplier *= 1.0;
  if (filters.pricingBucket === '10000-20000') multiplier *= 1.25;
  if (filters.pricingBucket === '>20000') multiplier *= 1.5;
  
  // Region impact
  if (filters.pricingRegion === 'North America') multiplier *= 1.3;
  if (filters.pricingRegion === 'Europe') multiplier *= 1.1;
  if (filters.pricingRegion === 'Asia Pacific') multiplier *= 0.9;
  if (filters.pricingRegion === 'Latin America') multiplier *= 0.7;
  
  return multiplier;
};

export const generateMonthlyAPData = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const baseValue = 5000000;
  
  return months.map((month, idx) => {
    const seasonalFactor = 0.8 + (idx / 12) * 0.4; // Seasonal variation
    const value = Math.floor((baseValue + getRandomValue(-1500000, 1500000)) * multiplier * seasonalFactor);
    return {
      name: month,
      value: Math.max(100000, value),
      overdue: Math.floor((1000000 + getRandomValue(-400000, 400000)) * multiplier * seasonalFactor * 0.2)
    };
  });
};

export const generateMonthlyAPBySupplier = (month: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const supplierCount = filters.supplier !== 'All' ? 1 : 10;
  const suppliersToShow = filters.supplier !== 'All' 
    ? [filters.supplier] 
    : suppliers.slice(0, supplierCount);
  
  return suppliersToShow.map((supplier, idx) => {
    const supplierFactor = 0.5 + (idx / supplierCount) * 1.5;
    return {
      name: supplier,
      value: Math.floor((600000 + getRandomValue(-200000, 400000)) * multiplier * supplierFactor),
      month
    };
  });
};

export const generateInvoiceList = (supplier: string, month: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const baseCount = 20;
  const count = Math.max(5, Math.floor(baseCount * multiplier));
  
  return Array.from({ length: count }, (_, i) => ({
    name: `INV-${month}-${supplier.substring(0,3).toUpperCase()}-${i + 1001}`,
    value: Math.floor((50000 + getRandomValue(-30000, 50000)) * multiplier),
    dueDate: `2024-${Math.max(1, months.indexOf(month) + 1)}-${getRandomValue(1, 28)}`,
    status: Math.random() > 0.25 ? 'Paid' : 'Overdue',
    supplier
  }));
};

export const generateContractUtilization = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  
  return [
    { name: 'Negotiated', value: Math.floor(40000000 * multiplier) },
    { name: 'Non-Negotiated', value: Math.floor(22000000 * multiplier) }
  ];
};

export const generateContractByDepartment = (category: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.7;
  const departments = ['Operations', 'IT', 'Marketing', 'HR', 'Finance', 'Sales'];
  
  return departments.map(dept => ({
    name: dept,
    value: Math.floor((5000000 + getRandomValue(-1000000, 2000000)) * multiplier),
    category
  }));
};

export const generateContractList = (department: string, category: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.4;
  const count = Math.floor(getRandomValue(8, 20) * (multiplier + 0.5));
  
  return Array.from({ length: count }, (_, i) => ({
    name: `CONTRACT-${department.substring(0, 3).toUpperCase()}-${i + 1}`,
    value: Math.floor((500000 + getRandomValue(-100000, 200000)) * multiplier),
    utilization: getRandomValue(60, 95),
    department,
    category
  }));
};

export const generateTopSuppliers = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const supplierCount = filters.supplier !== 'All' ? 1 : 12;
  const suppliersToShow = filters.supplier !== 'All' 
    ? [filters.supplier] 
    : suppliers.slice(0, supplierCount);
  
  return suppliersToShow
    .map((supplier, idx) => {
      const rankFactor = 2 - (idx / supplierCount);
      return {
        name: supplier,
        value: Math.floor((6000000 + getRandomValue(-2000000, 3000000)) * multiplier * rankFactor)
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);
};

export const generateSupplierMonthlyTrend = (supplier: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.6;
  
  return months.map(month => ({
    name: month,
    value: Math.floor((500000 + getRandomValue(-100000, 150000)) * multiplier),
    supplier
  }));
};

export const generateAPByPricingBucket = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const bucketsToShow = filters.pricingBucket !== 'All' 
    ? [filters.pricingBucket] 
    : pricingBuckets;
  
  return bucketsToShow.map(bucket => ({
    name: bucket,
    value: Math.floor((8000000 + getRandomValue(-2000000, 3000000)) * multiplier)
  }));
};

export const generatePricingBucketBySupplier = (bucket: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.5;
  const supplierCount = filters.supplier !== 'All' ? 1 : 8;
  const suppliersToShow = filters.supplier !== 'All' 
    ? [filters.supplier] 
    : suppliers.slice(0, supplierCount);
  
  return suppliersToShow.map(supplier => ({
    name: supplier,
    value: Math.floor((1000000 + getRandomValue(-300000, 500000)) * multiplier),
    bucket
  }));
};

export const generateInvoiceExceptionData = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  
  return months.map((month, idx) => {
    const trend = 0.7 + (idx / 12) * 0.6;
    const total = Math.floor((1200 + getRandomValue(-300, 400)) * multiplier * trend);
    const exceptions = Math.floor(total * (0.15 + Math.random() * 0.2));
    return {
      name: month,
      value: total,
      total,
      exceptions,
      rate: ((exceptions / total) * 100).toFixed(2)
    };
  });
};

export const generateExceptionByType = (month: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.6;
  const types = ['Pricing Error', 'Missing PO', 'Wrong Quantity', 'Tax Issue', 'Duplicate Invoice'];
  
  return types.map(type => ({
    name: type,
    value: Math.floor((40 + getRandomValue(-10, 20)) * multiplier),
    month
  }));
};

export const generateExceptionInvoiceList = (type: string, month: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.4;
  const count = Math.floor(getRandomValue(10, 30) * (multiplier + 0.5));
  
  return Array.from({ length: count }, (_, i) => ({
    name: `INV-${month}-EXC-${i + 5001}`,
    value: Math.floor((30000 + getRandomValue(-10000, 15000)) * multiplier),
    reason: type,
    supplier: suppliers[getRandomValue(0, suppliers.length - 1)],
    month
  }));
};

export const generateProcessTimeData = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  
  return months.map((month, idx) => {
    const efficiencyTrend = 1.2 - (idx / 12) * 0.4; // Improving over time
    const days = Math.max(10, Math.floor((28 + getRandomValue(-8, 12)) * multiplier * efficiencyTrend));
    return {
      name: month,
      value: days,
      days
    };
  });
};

export const generateProcessTimeBySupplier = (month: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.7;
  const supplierCount = filters.supplier !== 'All' ? 1 : 10;
  const suppliersToShow = filters.supplier !== 'All' 
    ? [filters.supplier] 
    : suppliers.slice(0, supplierCount);
  
  return suppliersToShow.map(supplier => ({
    name: supplier,
    value: Math.floor((28 + getRandomValue(-8, 12)) * (multiplier + 0.3)),
    days: Math.floor((28 + getRandomValue(-8, 12)) * (multiplier + 0.3)),
    month
  }));
};

export const generateInvoicesBySupplier = (supplier: string, month: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.3;
  const count = Math.floor(getRandomValue(15, 40) * (multiplier + 0.5));
  
  return Array.from({ length: count }, (_, i) => ({
    name: `INV-${month}-${supplier.substring(0, 3).toUpperCase()}-${i + 7001}`,
    value: Math.floor((25000 + getRandomValue(-8000, 12000)) * multiplier),
    processDays: getRandomValue(15, 45),
    supplier,
    month
  }));
};

export const generateTopSuppliersByInvoiceValue = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const supplierCount = filters.supplier !== 'All' ? 1 : 10;
  const suppliersToShow = filters.supplier !== 'All' 
    ? [filters.supplier] 
    : suppliers.slice(0, supplierCount);
  
  return suppliersToShow
    .map(supplier => ({
      name: supplier,
      value: Math.floor((7000000 + getRandomValue(-1500000, 2500000)) * multiplier)
    }))
    .sort((a, b) => b.value - a.value);
};

export const generateSupplierByRegion = (supplier: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.6;
  const regionsToShow = filters.pricingRegion !== 'All' 
    ? [filters.pricingRegion] 
    : pricingRegions;
  
  return regionsToShow.map(region => ({
    name: region,
    value: Math.floor((1500000 + getRandomValue(-400000, 600000)) * multiplier),
    supplier
  }));
};

export const generateAPByInvoiceValue = (filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters);
  const ranges = ['<500', '500-1000', '1000-5000', '5000-10000', '>10000'];
  
  return ranges.map(range => ({
    name: range,
    value: Math.floor((10000000 + getRandomValue(-2000000, 4000000)) * multiplier)
  }));
};

export const generateInvoiceRangeBySupplier = (range: string, filters: FilterState): ChartDataPoint[] => {
  const multiplier = getFilteredMultiplier(filters) * 0.5;
  const supplierCount = filters.supplier !== 'All' ? 1 : 8;
  const suppliersToShow = filters.supplier !== 'All' 
    ? [filters.supplier] 
    : suppliers.slice(0, supplierCount);
  
  return suppliersToShow.map(supplier => ({
    name: supplier,
    value: Math.floor((1200000 + getRandomValue(-300000, 500000)) * multiplier),
    range
  }));
};

export const getFilterOptions = () => ({
  years: ['All', '2024', '2023', '2022'],
  quarters: ['All', 'Q1', 'Q2', 'Q3', 'Q4'],
  months: ['All', ...months],
  suppliers: ['All', ...suppliers],
  deliveryMethods: ['All', ...deliveryMethods],
  poNumbers: ['All', 'PO-2024-001', 'PO-2024-002', 'PO-2024-003', 'PO-2024-004'],
  pricingBuckets: ['All', ...pricingBuckets],
  pricingRegions: ['All', ...pricingRegions]
});
