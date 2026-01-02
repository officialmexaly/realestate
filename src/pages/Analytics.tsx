import React from 'react';
import { MetricCard } from '../components/MetricCard';
import { DollarSign, Users, Wrench, TrendingUp } from 'lucide-react';
export function Analytics() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Analytics
          </h1>
          <p className="text-slate-500">
            Portfolio performance and key metrics.
          </p>
        </div>
        <select className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500">
          <option>Last 30 Days</option>
          <option>Last Quarter</option>
          <option>Year to Date</option>
          <option>All Time</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard title="Total Revenue" value="$385,200" trend="+8.2%" trendUp={true} icon={<DollarSign size={20} />} />
        <MetricCard title="Occupancy Rate" value="94%" trend="+2.1%" trendUp={true} icon={<Users size={20} />} />
        <MetricCard title="Maintenance Costs" value="$12,450" trend="-4.5%" trendUp={true} icon={<Wrench size={20} />} />
        <MetricCard title="Net Operating Income" value="$245,800" trend="+10.5%" trendUp={true} icon={<TrendingUp size={20} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-80 flex items-center justify-center">
          <p className="text-slate-500">Revenue Trend Chart Placeholder</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-80 flex items-center justify-center">
          <p className="text-slate-500">
            Occupancy vs Vacancy Chart Placeholder
          </p>
        </div>
      </div>
    </div>;
}