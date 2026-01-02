import React from 'react';
import { BarChart3, PieChart, TrendingUp, FileText } from 'lucide-react';
const reports = [{
  title: 'Financial Summary',
  description: 'Income, expenses, and net operating income.',
  icon: <TrendingUp size={24} />,
  category: 'Financial'
}, {
  title: 'Rent Roll',
  description: 'Detailed rent collection status by unit.',
  icon: <FileText size={24} />,
  category: 'Financial'
}, {
  title: 'Occupancy Rate',
  description: 'Historical occupancy trends and vacancy analysis.',
  icon: <PieChart size={24} />,
  category: 'Operations'
}, {
  title: 'Maintenance Costs',
  description: 'Repair expenses by category and property.',
  icon: <BarChart3 size={24} />,
  category: 'Maintenance'
}, {
  title: 'Lease Expirations',
  description: 'Upcoming lease renewals and terminations.',
  icon: <FileText size={24} />,
  category: 'Leasing'
}, {
  title: 'Vendor Spending',
  description: 'Total payments to vendors and contractors.',
  icon: <BarChart3 size={24} />,
  category: 'Financial'
}];
export function Reports() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Reports
          </h1>
          <p className="text-slate-500">
            Generate insights and analyze portfolio performance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => <div key={index} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500/50 hover:shadow-lg transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-500/10 group-hover:scale-110 transition-all">
              {report.icon}
            </div>
            <div className="mb-2">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                {report.category}
              </span>
            </div>
            <h3 className="text-lg font-medium text-slate-200 mb-2 group-hover:text-blue-400 transition-colors">
              {report.title}
            </h3>
            <p className="text-slate-500 text-sm">{report.description}</p>
          </div>)}
      </div>
    </div>;
}