import React, { useState } from 'react';
import VenueLayout from '@/components/layout/VenueLayout';
import Dashboard from '@/pages/dashboard/Dashboard';
import Revenue from '@/pages/revenue/Revenue';
import Events from '@/pages/events/Events';
import Artists from '@/pages/artists/Artists';
import Staff from '@/pages/staff/Staff';
import Analytics from '@/pages/analytics/Analytics';
import Settings from '@/pages/settings/Settings';

const VenuePortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'revenue':
        return <Revenue />;
      case 'events':
        return <Events />;
      case 'artists':
        return <Artists />;
      case 'staff':
        return <Staff />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <VenueLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </VenueLayout>
  );
};

export default VenuePortal;
