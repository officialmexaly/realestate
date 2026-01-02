import React from 'react';
import { DataTable } from '../components/DataTable';
import { Grid3x3, Home, Building } from 'lucide-react';
interface Unit {
  id: string;
  unitNumber: string;
  property: string;
  type: string;
  sqft: number;
  rent: string;
  status: 'Occupied' | 'Vacant' | 'Maintenance';
  tenant: string;
}
const mockUnits: Unit[] = [{
  id: '1',
  unitNumber: '101',
  property: 'Sunset Heights',
  type: '1B/1B',
  sqft: 750,
  rent: '$2,400',
  status: 'Occupied',
  tenant: 'Sarah Chen'
}, {
  id: '2',
  unitNumber: '102',
  property: 'Sunset Heights',
  type: '2B/2B',
  sqft: 1100,
  rent: '$3,200',
  status: 'Vacant',
  tenant: '-'
}, {
  id: '3',
  unitNumber: '201',
  property: 'The Meridian',
  type: 'Studio',
  sqft: 500,
  rent: '$1,800',
  status: 'Occupied',
  tenant: 'Mike Ross'
}, {
  id: '4',
  unitNumber: '202',
  property: 'The Meridian',
  type: '1B/1B',
  sqft: 800,
  rent: '$2,600',
  status: 'Maintenance',
  tenant: '-'
}, {
  id: '5',
  unitNumber: '301',
  property: 'Oakwood Commons',
  type: '3B/2B',
  sqft: 1500,
  rent: '$4,100',
  status: 'Occupied',
  tenant: 'Family Robinson'
}, {
  id: '6',
  unitNumber: '302',
  property: 'Oakwood Commons',
  type: '2B/2B',
  sqft: 1200,
  rent: '$3,400',
  status: 'Occupied',
  tenant: 'James Bond'
}, {
  id: '7',
  unitNumber: '401',
  property: 'Highland Park',
  type: 'Penthouse',
  sqft: 2200,
  rent: '$6,500',
  status: 'Occupied',
  tenant: 'Elon Musk'
}, {
  id: '8',
  unitNumber: '402',
  property: 'Highland Park',
  type: '1B/1B',
  sqft: 850,
  rent: '$2,800',
  status: 'Vacant',
  tenant: '-'
}];
export function Units() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Units
          </h1>
          <p className="text-slate-500">
            Manage individual units across your portfolio.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg font-medium hover:bg-slate-700 transition-colors">
            Bulk Edit
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
            Add Unit
          </button>
        </div>
      </div>

      <DataTable data={mockUnits} searchPlaceholder="Search units..." columns={[{
      key: 'unitNumber',
      header: 'Unit',
      width: '10%',
      render: item => <span className="font-medium text-slate-200">
                {item.unitNumber}
              </span>,
      sortable: true
    }, {
      key: 'property',
      header: 'Property',
      width: '20%',
      render: item => <div className="flex items-center gap-2 text-slate-300">
                <Building size={14} className="text-slate-500" />
                {item.property}
              </div>,
      sortable: true
    }, {
      key: 'type',
      header: 'Type',
      width: '15%',
      sortable: true
    }, {
      key: 'sqft',
      header: 'Sq Ft',
      width: '10%',
      render: item => <span>{item.sqft.toLocaleString()}</span>,
      sortable: true
    }, {
      key: 'rent',
      header: 'Market Rent',
      width: '15%',
      render: item => <span className="font-medium text-slate-200">{item.rent}</span>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Occupied' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Vacant' ? 'bg-slate-700/30 text-slate-400 border-slate-600/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                {item.status}
              </span>,
      sortable: true
    }, {
      key: 'tenant',
      header: 'Tenant',
      width: '15%',
      render: item => <span className={item.tenant === '-' ? 'text-slate-600' : 'text-slate-300'}>
                {item.tenant}
              </span>
    }]} />
    </div>;
}