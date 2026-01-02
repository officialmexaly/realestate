import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Building2, Users, DollarSign, FileText, Wrench } from 'lucide-react';
import { TabGroup } from '../components/TabGroup';
import { MetricCard } from '../components/MetricCard';
interface PropertyDetailProps {
  id: string;
  onBack: () => void;
}
export function PropertyDetail({
  id,
  onBack
}: PropertyDetailProps) {
  const [activeTab, setActiveTab] = useState('Overview');
  // Mock data fetching based on ID
  const property = {
    name: 'Sunset Heights',
    address: '1240 Sunset Blvd, Los Angeles, CA 90026',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    stats: {
      units: 45,
      occupancy: '98%',
      revenue: '$125,000',
      maintenance: 3
    }
  };
  return <div className="min-h-full bg-slate-950">
      {/* Hero Header */}
      <div className="relative h-64 w-full">
        <div className="absolute inset-0">
          <img src={property.image} alt={property.name} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        <div className="absolute top-6 left-8">
          <button onClick={onBack} className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-lg text-sm text-slate-200 hover:bg-slate-900 hover:border-slate-600 transition-all">
            <ArrowLeft size={16} />
            Back to Properties
          </button>
        </div>

        <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
              {property.name}
            </h1>
            <div className="flex items-center text-slate-300">
              <MapPin size={18} className="mr-2 text-blue-400" />
              {property.address}
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white text-slate-900 rounded-lg font-medium hover:bg-slate-100 transition-colors">
              Edit Property
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20">
              View Floor Plan
            </button>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-[1400px] mx-auto">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <MetricCard title="Total Units" value={property.stats.units.toString()} trend="Full Capacity" trendUp={true} icon={<Building2 size={20} />} />
          <MetricCard title="Occupancy Rate" value={property.stats.occupancy} trend="+2.4%" trendUp={true} icon={<Users size={20} />} />
          <MetricCard title="Monthly Revenue" value={property.stats.revenue} trend="+5.1%" trendUp={true} icon={<DollarSign size={20} />} />
          <MetricCard title="Open Tickets" value={property.stats.maintenance.toString()} trend="Low Priority" trendUp={true} icon={<Wrench size={20} />} />
        </div>

        <TabGroup tabs={['Overview', 'Units', 'Tenants', 'Financials', 'Documents']} activeTab={activeTab} onChange={setActiveTab} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-medium text-slate-200 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {[1, 2, 3].map(i => <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-800 last:border-0 last:pb-0">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-blue-400 mt-1">
                      <FileText size={14} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200">
                        Lease renewed for Unit 304
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        2 hours ago • Sarah Chen
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-medium text-slate-200 mb-4">
                Property Manager
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
                <div>
                  <div className="font-medium text-slate-200">Alex Morgan</div>
                  <div className="text-xs text-slate-500">Head of Property</div>
                </div>
              </div>
              <button className="w-full py-2 border border-slate-700 rounded-lg text-sm text-slate-300 hover:bg-slate-800 transition-colors">
                Contact Manager
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}