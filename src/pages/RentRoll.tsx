import React from 'react';
import { DataTable } from '../components/DataTable';
import { DollarSign, TrendingUp, AlertCircle } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
interface RentEntry {
  id: string;
  unit: string;
  tenant: string;
  rent: string;
  paid: string;
  balance: string;
  status: 'Paid' | 'Partial' | 'Late' | 'Unpaid';
}
const mockRentRoll: RentEntry[] = [{
  id: '1',
  unit: '101',
  tenant: 'Sarah Chen',
  rent: '$2,400',
  paid: '$2,400',
  balance: '$0',
  status: 'Paid'
}, {
  id: '2',
  unit: '102',
  tenant: 'Mike Ross',
  rent: '$3,200',
  paid: '$0',
  balance: '$3,200',
  status: 'Late'
}, {
  id: '3',
  unit: '201',
  tenant: 'John Doe',
  rent: '$1,800',
  paid: '$1,000',
  balance: '$800',
  status: 'Partial'
}, {
  id: '4',
  unit: '202',
  tenant: 'Jane Smith',
  rent: '$2,600',
  paid: '$2,600',
  balance: '$0',
  status: 'Paid'
}, {
  id: '5',
  unit: '301',
  tenant: 'Bob Wilson',
  rent: '$4,100',
  paid: '$0',
  balance: '$4,100',
  status: 'Unpaid'
}];
export function RentRoll() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Rent Roll
          </h1>
          <p className="text-slate-500">
            Track rent collection and outstanding balances.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg font-medium hover:bg-slate-700 transition-colors">
            Export CSV
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
            Record Payment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard title="Total Collected" value="$145,200" trend="+12%" trendUp={true} icon={<DollarSign size={20} />} />
        <MetricCard title="Collection Rate" value="92%" trend="+2%" trendUp={true} icon={<TrendingUp size={20} />} />
        <MetricCard title="Outstanding" value="$12,400" trend="-5%" trendUp={true} icon={<AlertCircle size={20} />} />
      </div>

      <DataTable data={mockRentRoll} searchPlaceholder="Search tenants..." columns={[{
      key: 'unit',
      header: 'Unit',
      width: '10%',
      render: item => <span className="font-medium text-slate-200">{item.unit}</span>,
      sortable: true
    }, {
      key: 'tenant',
      header: 'Tenant',
      width: '25%',
      render: item => <span className="text-slate-300">{item.tenant}</span>,
      sortable: true
    }, {
      key: 'rent',
      header: 'Rent',
      width: '15%',
      render: item => <span className="text-slate-300">{item.rent}</span>,
      sortable: true
    }, {
      key: 'paid',
      header: 'Paid',
      width: '15%',
      render: item => <span className="text-emerald-400">{item.paid}</span>,
      sortable: true
    }, {
      key: 'balance',
      header: 'Balance',
      width: '15%',
      render: item => <span className={item.balance === '$0' ? 'text-slate-500' : 'text-rose-400 font-medium'}>
                {item.balance}
              </span>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Partial' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                {item.status}
              </span>,
      sortable: true
    }]} />
    </div>;
}