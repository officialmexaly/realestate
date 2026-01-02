import React from 'react';
import { DataTable } from '../components/DataTable';
import { User, Mail, Phone, Calendar } from 'lucide-react';
interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  property: string;
  unit: string;
  leaseEnd: string;
  status: 'Current' | 'Notice Given' | 'Past Due';
}
const mockTenants: Tenant[] = [{
  id: '1',
  name: 'Sarah Chen',
  email: 'sarah.chen@example.com',
  phone: '(555) 123-4567',
  property: 'Sunset Heights',
  unit: '101',
  leaseEnd: '2024-08-15',
  status: 'Current'
}, {
  id: '2',
  name: 'Michael Ross',
  email: 'm.ross@example.com',
  phone: '(555) 987-6543',
  property: 'Sunset Heights',
  unit: '204',
  leaseEnd: '2024-12-01',
  status: 'Past Due'
}, {
  id: '3',
  name: 'Emma Watson',
  email: 'emma.w@example.com',
  phone: '(555) 456-7890',
  property: 'The Meridian',
  unit: 'B-12',
  leaseEnd: '2024-06-30',
  status: 'Notice Given'
}, {
  id: '4',
  name: 'James Rodriguez',
  email: 'j.rodriguez@example.com',
  phone: '(555) 234-5678',
  property: 'Oakwood Commons',
  unit: '305',
  leaseEnd: '2025-01-15',
  status: 'Current'
}, {
  id: '5',
  name: 'Lisa Park',
  email: 'lisa.park@example.com',
  phone: '(555) 876-5432',
  property: 'Highland Park',
  unit: 'PH-1',
  leaseEnd: '2024-11-30',
  status: 'Current'
}];
export function TenantsList() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Tenants
          </h1>
          <p className="text-slate-500">
            Directory of all current and past residents.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Add Tenant
        </button>
      </div>

      <DataTable data={mockTenants} searchPlaceholder="Search tenants..." columns={[{
      key: 'name',
      header: 'Tenant',
      width: '25%',
      render: item => <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                  <User size={16} />
                </div>
                <div>
                  <div className="font-medium text-slate-200">{item.name}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-1">
                    <Mail size={10} /> {item.email}
                  </div>
                </div>
              </div>,
      sortable: true
    }, {
      key: 'property',
      header: 'Property',
      width: '20%',
      render: item => <div>
                <div className="text-slate-200">{item.property}</div>
                <div className="text-xs text-slate-500">Unit {item.unit}</div>
              </div>,
      sortable: true
    }, {
      key: 'phone',
      header: 'Contact',
      width: '15%',
      render: item => <div className="flex items-center text-slate-400 text-xs">
                <Phone size={12} className="mr-1.5" />
                {item.phone}
              </div>
    }, {
      key: 'leaseEnd',
      header: 'Lease End',
      width: '15%',
      render: item => <div className="flex items-center text-slate-400 text-xs">
                <Calendar size={12} className="mr-1.5" />
                {item.leaseEnd}
              </div>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Current' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Notice Given' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                {item.status}
              </span>,
      sortable: true
    }]} />
    </div>;
}