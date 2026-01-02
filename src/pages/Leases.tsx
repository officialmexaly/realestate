import React from 'react';
import { DataTable } from '../components/DataTable';
import { FileText, Calendar, AlertCircle } from 'lucide-react';
interface Lease {
  id: string;
  tenant: string;
  property: string;
  unit: string;
  startDate: string;
  endDate: string;
  rent: string;
  status: 'Active' | 'Expiring Soon' | 'Expired';
}
const mockLeases: Lease[] = [{
  id: '1',
  tenant: 'Sarah Chen',
  property: 'Sunset Heights',
  unit: '101',
  startDate: '2023-01-01',
  endDate: '2024-01-01',
  rent: '$2,400',
  status: 'Active'
}, {
  id: '2',
  tenant: 'Mike Ross',
  property: 'The Meridian',
  unit: '201',
  startDate: '2022-06-15',
  endDate: '2023-06-15',
  rent: '$1,800',
  status: 'Expiring Soon'
}, {
  id: '3',
  tenant: 'John Doe',
  property: 'Oakwood Commons',
  unit: '301',
  startDate: '2021-01-01',
  endDate: '2022-01-01',
  rent: '$4,100',
  status: 'Expired'
}, {
  id: '4',
  tenant: 'Jane Smith',
  property: 'Highland Park',
  unit: '401',
  startDate: '2023-03-01',
  endDate: '2024-03-01',
  rent: '$6,500',
  status: 'Active'
}, {
  id: '5',
  tenant: 'Bob Wilson',
  property: 'River View',
  unit: '105',
  startDate: '2023-02-01',
  endDate: '2024-02-01',
  rent: '$1,950',
  status: 'Active'
}];
export function Leases() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Leases
          </h1>
          <p className="text-slate-500">
            Track lease agreements, renewals, and expirations.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg font-medium hover:bg-slate-700 transition-colors">
            Timeline View
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
            New Lease
          </button>
        </div>
      </div>

      <DataTable data={mockLeases} searchPlaceholder="Search leases..." columns={[{
      key: 'tenant',
      header: 'Tenant',
      width: '20%',
      render: item => <span className="font-medium text-slate-200">{item.tenant}</span>,
      sortable: true
    }, {
      key: 'property',
      header: 'Property',
      width: '20%',
      render: item => <div>
                <div className="text-slate-300">{item.property}</div>
                <div className="text-xs text-slate-500">Unit {item.unit}</div>
              </div>,
      sortable: true
    }, {
      key: 'startDate',
      header: 'Start Date',
      width: '15%',
      render: item => <div className="flex items-center text-slate-400 text-sm">
                <Calendar size={14} className="mr-2" />
                {item.startDate}
              </div>,
      sortable: true
    }, {
      key: 'endDate',
      header: 'End Date',
      width: '15%',
      render: item => <div className="flex items-center text-slate-400 text-sm">
                <Calendar size={14} className="mr-2" />
                {item.endDate}
              </div>,
      sortable: true
    }, {
      key: 'rent',
      header: 'Rent',
      width: '15%',
      render: item => <span className="font-medium text-slate-200">{item.rent}</span>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Expiring Soon' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                {item.status === 'Expiring Soon' && <AlertCircle size={12} className="mr-1" />}
                {item.status}
              </span>,
      sortable: true
    }]} />
    </div>;
}