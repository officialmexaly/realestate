import React from 'react';
import { DataTable } from '../components/DataTable';
import { ClipboardCheck, Calendar, MapPin } from 'lucide-react';
interface Inspection {
  id: string;
  property: string;
  unit: string;
  type: string;
  date: string;
  inspector: string;
  status: 'Scheduled' | 'Completed' | 'Overdue';
}
const mockInspections: Inspection[] = [{
  id: '1',
  property: 'Sunset Heights',
  unit: '101',
  type: 'Move-in',
  date: '2023-05-20',
  inspector: 'Alex Morgan',
  status: 'Scheduled'
}, {
  id: '2',
  property: 'The Meridian',
  unit: '205',
  type: 'Routine',
  date: '2023-05-18',
  inspector: 'John Doe',
  status: 'Completed'
}, {
  id: '3',
  property: 'Oakwood Commons',
  unit: '302',
  type: 'Safety',
  date: '2023-05-10',
  inspector: 'Jane Smith',
  status: 'Overdue'
}, {
  id: '4',
  property: 'Highland Park',
  unit: 'Lobby',
  type: 'Compliance',
  date: '2023-06-01',
  inspector: 'External',
  status: 'Scheduled'
}];
export function Inspections() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Inspections
          </h1>
          <p className="text-slate-500">
            Schedule and track property inspections.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Schedule Inspection
        </button>
      </div>

      <DataTable data={mockInspections} searchPlaceholder="Search inspections..." columns={[{
      key: 'type',
      header: 'Type',
      width: '20%',
      render: item => <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                  <ClipboardCheck size={16} />
                </div>
                <span className="font-medium text-slate-200">{item.type}</span>
              </div>,
      sortable: true
    }, {
      key: 'property',
      header: 'Location',
      width: '25%',
      render: item => <div className="flex items-center gap-2 text-slate-300">
                <MapPin size={14} className="text-slate-500" />
                {item.property} <span className="text-slate-600">•</span> Unit{' '}
                {item.unit}
              </div>,
      sortable: true
    }, {
      key: 'date',
      header: 'Date',
      width: '15%',
      render: item => <div className="flex items-center text-slate-400 text-sm">
                <Calendar size={14} className="mr-2" />
                {item.date}
              </div>,
      sortable: true
    }, {
      key: 'inspector',
      header: 'Inspector',
      width: '20%',
      render: item => <span className="text-slate-300">{item.inspector}</span>
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Overdue' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                {item.status}
              </span>,
      sortable: true
    }]} />
    </div>;
}