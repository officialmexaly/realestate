import React from 'react';
import { DataTable } from '../components/DataTable';
import { Shield, UserPlus } from 'lucide-react';
interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Staff' | 'Viewer';
  status: 'Active' | 'Invited';
  lastActive: string;
}
const mockTeam: TeamMember[] = [{
  id: '1',
  name: 'Alex Morgan',
  email: 'alex@propstack.com',
  role: 'Admin',
  status: 'Active',
  lastActive: 'Now'
}, {
  id: '2',
  name: 'Sarah Connor',
  email: 'sarah@propstack.com',
  role: 'Manager',
  status: 'Active',
  lastActive: '2 hours ago'
}, {
  id: '3',
  name: 'John Smith',
  email: 'john@propstack.com',
  role: 'Staff',
  status: 'Active',
  lastActive: 'Yesterday'
}, {
  id: '4',
  name: 'Emily Blunt',
  email: 'emily@propstack.com',
  role: 'Viewer',
  status: 'Invited',
  lastActive: '-'
}];
export function Team() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Team
          </h1>
          <p className="text-slate-500">Manage user access and permissions.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          <UserPlus size={18} />
          Invite Member
        </button>
      </div>

      <DataTable data={mockTeam} searchPlaceholder="Search team members..." columns={[{
      key: 'name',
      header: 'Name',
      width: '25%',
      render: item => <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-xs font-bold text-white">
                  {item.name.charAt(0)}
                </div>
                <div className="font-medium text-slate-200">{item.name}</div>
              </div>,
      sortable: true
    }, {
      key: 'email',
      header: 'Email',
      width: '25%',
      render: item => <span className="text-slate-400">{item.email}</span>,
      sortable: true
    }, {
      key: 'role',
      header: 'Role',
      width: '15%',
      render: item => <div className="flex items-center gap-2 text-slate-300">
                <Shield size={14} className="text-blue-400" />
                {item.role}
              </div>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-700/30 text-slate-400 border-slate-600/30'}`}>
                {item.status}
              </span>,
      sortable: true
    }, {
      key: 'lastActive',
      header: 'Last Active',
      width: '20%',
      render: item => <span className="text-slate-500 text-sm">{item.lastActive}</span>,
      sortable: true
    }]} />
    </div>;
}