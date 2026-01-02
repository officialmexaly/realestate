import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, Calendar, DollarSign, User } from 'lucide-react';
interface Application {
  id: string;
  applicant: string;
  property: string;
  unit: string;
  appliedDate: string;
  income: string;
  creditScore: number;
  status: 'New' | 'Under Review' | 'Approved' | 'Rejected';
}
const mockApplications: Application[] = [{
  id: '1',
  applicant: 'Alice Johnson',
  property: 'Sunset Heights',
  unit: '102',
  appliedDate: '2023-05-10',
  income: '$85k',
  creditScore: 720,
  status: 'New'
}, {
  id: '2',
  applicant: 'Bob Smith',
  property: 'The Meridian',
  unit: '202',
  appliedDate: '2023-05-09',
  income: '$120k',
  creditScore: 780,
  status: 'New'
}, {
  id: '3',
  applicant: 'Charlie Brown',
  property: 'Oakwood Commons',
  unit: '302',
  appliedDate: '2023-05-08',
  income: '$65k',
  creditScore: 650,
  status: 'Under Review'
}, {
  id: '4',
  applicant: 'David Lee',
  property: 'Highland Park',
  unit: '402',
  appliedDate: '2023-05-05',
  income: '$95k',
  creditScore: 710,
  status: 'Approved'
}, {
  id: '5',
  applicant: 'Eve Wilson',
  property: 'River View',
  unit: '106',
  appliedDate: '2023-05-01',
  income: '$45k',
  creditScore: 580,
  status: 'Rejected'
}];
const columns = ['New', 'Under Review', 'Approved', 'Rejected'];
export function Applications() {
  return <div className="p-8 max-w-[1400px] mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Applications
          </h1>
          <p className="text-slate-500">
            Manage and screen incoming tenant applications.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Invite Applicant
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-6 min-w-max h-full">
          {columns.map(status => <div key={status} className="w-80 flex flex-col">
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="font-medium text-slate-400 text-sm uppercase tracking-wider">
                  {status}
                </h3>
                <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">
                  {mockApplications.filter(a => a.status === status).length}
                </span>
              </div>

              <div className="flex-1 bg-slate-900/50 rounded-xl border border-slate-800/50 p-3 space-y-3">
                {mockApplications.filter(a => a.status === status).map(app => <motion.div key={app.id} layoutId={app.id} className="bg-slate-900 border border-slate-700 rounded-lg p-4 shadow-sm hover:border-blue-500/50 hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                            {app.applicant.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-slate-200">
                              {app.applicant}
                            </h4>
                            <p className="text-xs text-slate-500">
                              {app.property}
                            </p>
                          </div>
                        </div>
                        <button className="text-slate-600 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-3">
                        <div className="flex items-center gap-1">
                          <User size={12} /> Unit {app.unit}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={12} /> {app.appliedDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign size={12} /> {app.income}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className={`font-medium ${app.creditScore >= 700 ? 'text-emerald-400' : app.creditScore >= 600 ? 'text-amber-400' : 'text-rose-400'}`}>
                            {app.creditScore}
                          </span>{' '}
                          Credit
                        </div>
                      </div>
                    </motion.div>)}
              </div>
            </div>)}
        </div>
      </div>
    </div>;
}