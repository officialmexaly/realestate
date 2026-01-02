import React from 'react';
import { DataTable } from '../components/DataTable';
import { Building2, MapPin, TrendingUp } from 'lucide-react';
interface Property {
  id: string;
  name: string;
  address: string;
  type: string;
  units: number;
  occupancy: number;
  revenue: string;
  status: 'Active' | 'Maintenance' | 'Review';
}
const mockProperties: Property[] = [{
  id: '1',
  name: 'Sunset Heights',
  address: '1240 Sunset Blvd, Los Angeles',
  type: 'Residential',
  units: 45,
  occupancy: 98,
  revenue: '$125,000',
  status: 'Active'
}, {
  id: '2',
  name: 'The Meridian',
  address: '880 Meridian Ave, San Jose',
  type: 'Commercial',
  units: 12,
  occupancy: 92,
  revenue: '$280,000',
  status: 'Active'
}, {
  id: '3',
  name: 'Oakwood Commons',
  address: '450 Oakwood Dr, Palo Alto',
  type: 'Mixed Use',
  units: 24,
  occupancy: 85,
  revenue: '$195,000',
  status: 'Maintenance'
}, {
  id: '4',
  name: 'Highland Park',
  address: '220 Highland St, San Francisco',
  type: 'Residential',
  units: 60,
  occupancy: 100,
  revenue: '$180,000',
  status: 'Active'
}, {
  id: '5',
  name: 'River View',
  address: '900 River Rd, Sacramento',
  type: 'Residential',
  units: 32,
  occupancy: 76,
  revenue: '$85,000',
  status: 'Review'
}];
interface PropertiesListProps {
  onNavigate: (view: string, id?: string) => void;
}
export function PropertiesList({
  onNavigate
}: PropertiesListProps) {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Properties
          </h1>
          <p className="text-slate-500">
            Manage your residential and commercial assets.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Add Property
        </button>
      </div>

      <DataTable data={mockProperties} onRowClick={item => onNavigate('property-detail', item.id)} searchPlaceholder="Search properties..." columns={[{
      key: 'name',
      header: 'Property Name',
      width: '25%',
      render: item => <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400">
                  <Building2 size={16} />
                </div>
                <div>
                  <div className="font-medium text-slate-200">{item.name}</div>
                  <div className="text-xs text-slate-500">{item.type}</div>
                </div>
              </div>,
      sortable: true
    }, {
      key: 'address',
      header: 'Location',
      width: '30%',
      render: item => <div className="flex items-center text-slate-400">
                <MapPin size={14} className="mr-1.5" />
                {item.address}
              </div>
    }, {
      key: 'units',
      header: 'Units',
      width: '10%',
      sortable: true
    }, {
      key: 'occupancy',
      header: 'Occupancy',
      width: '15%',
      render: item => <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.occupancy > 90 ? 'bg-emerald-500' : item.occupancy > 70 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{
            width: `${item.occupancy}%`
          }} />
                </div>
                <span className="text-xs font-medium">{item.occupancy}%</span>
              </div>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '10%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Maintenance' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                {item.status}
              </span>,
      sortable: true
    }, {
      key: 'revenue',
      header: 'Monthly Revenue',
      width: '10%',
      render: item => <div className="font-medium text-slate-200">{item.revenue}</div>,
      sortable: true
    }]} />
    </div>;
}