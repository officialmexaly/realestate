import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { FloorPlan } from './pages/FloorPlan';
import { PropertiesList } from './pages/PropertiesList';
import { PropertyDetail } from './pages/PropertyDetail';
import { TenantsList } from './pages/TenantsList';
import { Units } from './pages/Units';
import { Leases } from './pages/Leases';
import { Applications } from './pages/Applications';
import { Maintenance } from './pages/Maintenance';
import { Vendors } from './pages/Vendors';
import { Inspections } from './pages/Inspections';
import { RentRoll } from './pages/RentRoll';
import { Accounting } from './pages/Accounting';
import { Invoices } from './pages/Invoices';
import { Reports } from './pages/Reports';
import { Messages } from './pages/Messages';
import { Announcements } from './pages/Announcements';
import { Documents } from './pages/Documents';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { Team } from './pages/Team';
import { CommandPalette } from './components/CommandPalette';
import { useCommandPalette } from './hooks/useCommandPalette';
import { ThemeProvider } from './contexts/ThemeContext';
export function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const {
    isOpen,
    open,
    close
  } = useCommandPalette();
  const handleNavigate = (view: string, id?: string) => {
    setCurrentView(view);
    if (id) setSelectedId(id);
  };
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'properties':
        return <PropertiesList onNavigate={handleNavigate} />;
      case 'property-detail':
        return <PropertyDetail id={selectedId || '1'} onBack={() => handleNavigate('properties')} />;
      case 'units':
        return <Units />;
      case 'tenants':
        return <TenantsList />;
      case 'leases':
        return <Leases />;
      case 'applications':
        return <Applications />;
      case 'maintenance':
        return <Maintenance />;
      case 'vendors':
        return <Vendors />;
      case 'inspections':
        return <Inspections />;
      case 'floorplan':
        return <FloorPlan />;
      case 'rentroll':
        return <RentRoll />;
      case 'accounting':
        return <Accounting />;
      case 'invoices':
        return <Invoices />;
      case 'reports':
        return <Reports />;
      case 'messages':
        return <Messages />;
      case 'announcements':
        return <Announcements />;
      case 'documents':
        return <Documents />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      case 'team':
        return <Team />;
      default:
        return <Dashboard />;
    }
  };
  return <ThemeProvider>
      <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
        {/* Sidebar */}
        <Sidebar currentView={currentView} onChangeView={handleNavigate} />

        {/* Main Content */}
        <div className="flex-1 ml-[280px] flex flex-col min-h-screen">
          <Header />

          <main className="flex-1 relative overflow-x-hidden">
            {renderContent()}
          </main>
        </div>

        {/* Global Overlays */}
        <CommandPalette isOpen={isOpen} onClose={close} />
      </div>
    </ThemeProvider>;
}