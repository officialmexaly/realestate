import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Users, Wrench, TrendingUp } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { PropertyCard } from '../components/PropertyCard';
import { TabGroup } from '../components/TabGroup';
const metrics = [{
  title: 'Total Portfolio Value',
  value: '$47.2M',
  trend: '+12.5%',
  trendUp: true,
  icon: <DollarSign size={20} />
}, {
  title: 'Average Occupancy',
  value: '94%',
  trend: '+2.1%',
  trendUp: true,
  icon: <Users size={20} />
}, {
  title: 'Active Maintenance',
  value: '12',
  trend: '-4',
  trendUp: true,
  icon: <Wrench size={20} />
}, {
  title: 'Monthly Revenue',
  value: '$385K',
  trend: '+8.2%',
  trendUp: true,
  icon: <TrendingUp size={20} />
}];
const properties = [{
  id: 1,
  name: 'Sunset Heights',
  address: '1240 Sunset Blvd, Los Angeles',
  value: '$4.2M',
  occupancy: 98,
  status: 'Active' as const,
  image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
}, {
  id: 2,
  name: 'The Meridian',
  address: '880 Meridian Ave, San Jose',
  value: '$8.5M',
  occupancy: 92,
  status: 'Active' as const,
  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
}, {
  id: 3,
  name: 'Oakwood Commons',
  address: '450 Oakwood Dr, Palo Alto',
  value: '$6.1M',
  occupancy: 85,
  status: 'Maintenance' as const,
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80'
}, {
  id: 4,
  name: 'Highland Park',
  address: '220 Highland St, San Francisco',
  value: '$5.8M',
  occupancy: 100,
  status: 'Active' as const,
  image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80'
}, {
  id: 5,
  name: 'River View',
  address: '900 River Rd, Sacramento',
  value: '$3.4M',
  occupancy: 76,
  status: 'Review' as const,
  image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
}, {
  id: 6,
  name: 'Tech Plaza',
  address: '100 Tech Way, Mountain View',
  value: '$12.5M',
  occupancy: 88,
  status: 'Active' as const,
  image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
}];
export function Dashboard() {
  const [activeTab, setActiveTab] = useState('Lease Overview');
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
          Dashboard Overview
        </h1>
        <p className="text-slate-500">
          Welcome back, Alex. Here's what's happening across your portfolio
          today.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {metrics.map((metric, index) => <MetricCard key={index} {...metric} />)}
      </div>

      {/* Tabs */}
      <TabGroup tabs={['Lease Overview', 'Maintenance', 'Financials']} activeTab={activeTab} onChange={setActiveTab} />

      {/* Content Area with Transition */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{
        opacity: 0,
        y: 10
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -10
      }} transition={{
        duration: 0.2
      }}>
          {activeTab === 'Lease Overview' && <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{
          visible: {
            transition: {
              staggerChildren: 0.05
            }
          }
        }} initial="hidden" animate="visible">
              {properties.map(prop => <PropertyCard key={prop.id} {...prop} />)}
            </motion.div>}

          {activeTab === 'Maintenance' && <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-500">
              <Wrench className="mx-auto mb-4 opacity-50" size={48} />
              <h3 className="text-lg font-medium text-slate-200 mb-2">
                Maintenance Requests
              </h3>
              <p>12 active tickets requiring attention across 3 properties.</p>
            </div>}

          {activeTab === 'Financials' && <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-500">
              <DollarSign className="mx-auto mb-4 opacity-50" size={48} />
              <h3 className="text-lg font-medium text-slate-200 mb-2">
                Financial Performance
              </h3>
              <p>
                Revenue is up 8.2% month over month. Detailed reports available.
              </p>
            </div>}
        </motion.div>
      </AnimatePresence>
    </div>;
}