import React from 'react';
import { DataTable } from '../components/DataTable';
import { Wrench, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
interface Ticket {
  id: string;
  title: string;
  property: string;
  unit: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Open' | 'In Progress' | 'Completed';
  assignedTo: string;
  date: string;
}
const mockTickets: Ticket[] = [{
  id: '1',
  title: 'Leaking Faucet',
  property: 'Sunset Heights',
  unit: '101',
  priority: 'Low',
  status: 'Open',
  assignedTo: 'Unassigned',
  date: '2023-05-15'
}, {
  id: '2',
  title: 'AC Not Working',
  property: 'The Meridian',
  unit: '205',
  priority: 'Urgent',
  status: 'In Progress',
  assignedTo: 'CoolAir HVAC',
  date: '2023-05-14'
}, {
  id: '3',
  title: 'Broken Window',
  property: 'Oakwood Commons',
  unit: '302',
  priority: 'High',
  status: 'Open',
  assignedTo: 'Glass Pros',
  date: '2023-05-13'
}, {
  id: '4',
  title: 'Paint Touchup',
  property: 'Highland Park',
  unit: 'Lobby',
  priority: 'Low',
  status: 'Completed',
  assignedTo: 'Internal',
  date: '2023-05-10'
}, {
  id: '5',
  title: 'Clogged Drain',
  property: 'River View',
  unit: '105',
  priority: 'Medium',
  status: 'In Progress',
  assignedTo: 'Rooter Hero',
  date: '2023-05-12'
}];
export function Maintenance() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Maintenance
          </h1>
          <p className="text-slate-500">
            Track work orders, repairs, and vendor assignments.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Create Request
        </button>
      </div>

      <DataTable data={mockTickets} searchPlaceholder="Search tickets..." columns={[{
      key: 'title',
      header: 'Issue',
      width: '25%',
      render: item => <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.priority === 'Urgent' ? 'bg-rose-500/20 text-rose-400' : item.priority === 'High' ? 'bg-orange-500/20 text-orange-400' : 'bg-slate-800 text-slate-400'}`}>
                  <Wrench size={16} />
                </div>
                <div>
                  <div className="font-medium text-slate-200">{item.title}</div>
                  <div className="text-xs text-slate-500">
                    #{item.id} • {item.date}
                  </div>
                </div>
              </div>,
      sortable: true
    }, {
      key: 'property',
      header: 'Location',
      width: '20%',
      render: item => <div>
                <div className="text-slate-300">{item.property}</div>
                <div className="text-xs text-slate-500">Unit {item.unit}</div>
              </div>,
      sortable: true
    }, {
      key: 'priority',
      header: 'Priority',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.priority === 'Urgent' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : item.priority === 'High' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : item.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                {item.priority === 'Urgent' && <AlertTriangle size={12} className="mr-1" />}
                {item.priority}
              </span>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <div className="flex items-center gap-2 text-sm">
                {item.status === 'Completed' ? <CheckCircle size={14} className="text-emerald-500" /> : item.status === 'In Progress' ? <Clock size={14} className="text-blue-500" /> : <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-600" />}
                <span className="text-slate-300">{item.status}</span>
              </div>,
      sortable: true
    }, {
      key: 'assignedTo',
      header: 'Assigned To',
      width: '15%',
      render: item => <span className="text-slate-400">{item.assignedTo}</span>
    }]} />
    </div>;
}