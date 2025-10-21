import { useState } from 'react';
 
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GlobalFilters } from '@/components/GlobalFilters';
import { StrategicValue } from './dashboards/StrategicValue';
import { OperationalEfficiency } from './dashboards/OperationalEfficiency';
import { RiskManagement } from './dashboards/RiskManagement';
import { FilterState, DashboardTab, ViewTab } from '@/types/dashboard';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('strategic');
  const [viewTab, setViewTab] = useState<ViewTab>('overview');
  const [filters, setFilters] = useState<FilterState>({
    year: 'All',
    quarter: 'All',
    month: 'All',
    supplier: 'All',
    deliveryMethod: 'All',
    poNumber: 'All',
    pricingBucket: 'All',
    pricingRegion: 'All',
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  

  const renderDashboard = () => {
    const props = { filters, viewTab };
    
    switch (activeTab) {
      case 'strategic':
        return <StrategicValue {...props} />;
      case 'operational':
        return <OperationalEfficiency {...props} />;
      case 'risk':
        return <RiskManagement {...props} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h1 className="text-2xl font-bold text-foreground">CFO Dashboard</h1>
                <p className="text-sm text-muted-foreground">Financial Intelligence Platform</p>
              </div>
            </div>
            <a href="https://dashbaord-landing.vercel.app/">
              <Button variant="outline" size="sm">← Back</Button>
            </a>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-4 gap-4">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as DashboardTab)}>
              <TabsList className="bg-secondary">
                <TabsTrigger 
                  value="strategic"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Strategic Value
                </TabsTrigger>
                <TabsTrigger 
                  value="operational"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Operational Efficiency
                </TabsTrigger>
                <TabsTrigger 
                  value="risk"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Risk Management
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <Tabs value={viewTab} onValueChange={(v) => setViewTab(v as ViewTab)}>
              <TabsList className="bg-card">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="detailed">Detailed</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="container mx-auto px-6 py-6">
        <GlobalFilters filters={filters} onFilterChange={handleFilterChange} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${viewTab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderDashboard()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;
