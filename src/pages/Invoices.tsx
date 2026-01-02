import React from 'react';
import { DataTable } from '../components/DataTable';
import { Receipt, Send, Download } from 'lucide-react';
interface Invoice {
  id: string;
  number: string;
  recipient: string;
  amount: string;
  date: string;
  dueDate: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue';
}
const mockInvoices: Invoice[] = [{
  id: '1',
  number: 'INV-2023-001',
  recipient: 'Sarah Chen',
  amount: '$2,400.00',
  date: '2023-05-01',
  dueDate: '2023-05-05',
  status: 'Paid'
}, {
  id: '2',
  number: 'INV-2023-002',
  recipient: 'Mike Ross',
  amount: '$3,200.00',
  date: '2023-05-01',
  dueDate: '2023-05-05',
  status: 'Overdue'
}, {
  id: '3',
  number: 'INV-2023-003',
  recipient: 'John Doe',
  amount: '$1,800.00',
  date: '2023-05-15',
  dueDate: '2023-05-20',
  status: 'Sent'
}, {
  id: '4',
  number: 'INV-2023-004',
  recipient: 'Jane Smith',
  amount: '$2,600.00',
  date: '2023-05-15',
  dueDate: '2023-05-20',
  status: 'Draft'
}];
export function Invoices() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Invoices
          </h1>
          <p className="text-slate-500">
            Manage billing and outgoing invoices.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Create Invoice
        </button>
      </div>

      <DataTable data={mockInvoices} searchPlaceholder="Search invoices..." columns={[{
      key: 'number',
      header: 'Invoice #',
      width: '15%',
      render: item => <span className="font-mono text-slate-300">{item.number}</span>,
      sortable: true
    }, {
      key: 'recipient',
      header: 'Recipient',
      width: '25%',
      render: item => <span className="font-medium text-slate-200">
                {item.recipient}
              </span>,
      sortable: true
    }, {
      key: 'amount',
      header: 'Amount',
      width: '15%',
      render: item => <span className="text-slate-200">{item.amount}</span>,
      sortable: true
    }, {
      key: 'dueDate',
      header: 'Due Date',
      width: '15%',
      render: item => <span className="text-slate-400 text-sm">{item.dueDate}</span>,
      sortable: true
    }, {
      key: 'status',
      header: 'Status',
      width: '15%',
      render: item => <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${item.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : item.status === 'Overdue' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : item.status === 'Sent' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-slate-700/30 text-slate-400 border-slate-600/30'}`}>
                {item.status}
              </span>,
      sortable: true
    }]} />
    </div>;
}