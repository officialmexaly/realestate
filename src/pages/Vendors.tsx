import React from 'react';
import { DataTable } from '../components/DataTable';
import { Truck, Star, Phone, Mail } from 'lucide-react';
interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  activeJobs: number;
  totalSpent: string;
  contact: string;
}
const mockVendors: Vendor[] = [{
  id: '1',
  name: 'CoolAir HVAC',
  category: 'HVAC',
  rating: 4.8,
  activeJobs: 2,
  totalSpent: '$12,500',
  contact: 'mike@coolair.com'
}, {
  id: '2',
  name: 'Glass Pros',
  category: 'Windows',
  rating: 4.5,
  activeJobs: 1,
  totalSpent: '$4,200',
  contact: 'info@glasspros.com'
}, {
  id: '3',
  name: 'Rooter Hero',
  category: 'Plumbing',
  rating: 4.9,
  activeJobs: 3,
  totalSpent: '$8,900',
  contact: 'dispatch@rooter.com'
}, {
  id: '4',
  name: 'Green Thumb',
  category: 'Landscaping',
  rating: 4.2,
  activeJobs: 0,
  totalSpent: '$15,000',
  contact: 'sarah@greenthumb.com'
}, {
  id: '5',
  name: 'Sparky Electric',
  category: 'Electrical',
  rating: 4.7,
  activeJobs: 1,
  totalSpent: '$6,800',
  contact: 'jim@sparky.com'
}];
export function Vendors() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Vendors
          </h1>
          <p className="text-slate-500">
            Manage contractors and service providers.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Add Vendor
        </button>
      </div>

      <DataTable data={mockVendors} searchPlaceholder="Search vendors..." columns={[{
      key: 'name',
      header: 'Vendor',
      width: '25%',
      render: item => <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                  <Truck size={16} />
                </div>
                <div>
                  <div className="font-medium text-slate-200">{item.name}</div>
                  <div className="text-xs text-slate-500">{item.category}</div>
                </div>
              </div>,
      sortable: true
    }, {
      key: 'rating',
      header: 'Rating',
      width: '15%',
      render: item => <div className="flex items-center text-amber-400 text-sm">
                <Star size={14} className="fill-current mr-1" />
                {item.rating}
              </div>,
      sortable: true
    }, {
      key: 'activeJobs',
      header: 'Active Jobs',
      width: '15%',
      render: item => <span className={`px-2 py-0.5 rounded text-xs font-medium ${item.activeJobs > 0 ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-800 text-slate-500'}`}>
                {item.activeJobs} Active
              </span>,
      sortable: true
    }, {
      key: 'totalSpent',
      header: 'Total Spent',
      width: '15%',
      render: item => <span className="text-slate-300">{item.totalSpent}</span>,
      sortable: true
    }, {
      key: 'contact',
      header: 'Contact',
      width: '20%',
      render: item => <div className="flex items-center text-slate-400 text-sm">
                <Mail size={14} className="mr-2" />
                {item.contact}
              </div>
    }]} />
    </div>;
}