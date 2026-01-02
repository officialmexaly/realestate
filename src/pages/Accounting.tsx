import React from 'react';
import { DataTable } from '../components/DataTable';
import { Calculator, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: string;
  type: 'Income' | 'Expense';
}
const mockTransactions: Transaction[] = [{
  id: '1',
  date: '2023-05-15',
  description: 'Rent Payment - Unit 101',
  category: 'Rental Income',
  amount: '$2,400.00',
  type: 'Income'
}, {
  id: '2',
  date: '2023-05-14',
  description: 'Plumbing Repair - Unit 205',
  category: 'Maintenance',
  amount: '$450.00',
  type: 'Expense'
}, {
  id: '3',
  date: '2023-05-13',
  description: 'Landscaping Service',
  category: 'Services',
  amount: '$1,200.00',
  type: 'Expense'
}, {
  id: '4',
  date: '2023-05-12',
  description: 'Rent Payment - Unit 302',
  category: 'Rental Income',
  amount: '$3,400.00',
  type: 'Income'
}, {
  id: '5',
  date: '2023-05-10',
  description: 'Insurance Premium',
  category: 'Insurance',
  amount: '$850.00',
  type: 'Expense'
}];
export function Accounting() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Accounting
          </h1>
          <p className="text-slate-500">
            Financial transactions and general ledger.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg font-medium hover:bg-slate-700 transition-colors">
            Reports
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
            Add Transaction
          </button>
        </div>
      </div>

      <DataTable data={mockTransactions} searchPlaceholder="Search transactions..." columns={[{
      key: 'date',
      header: 'Date',
      width: '15%',
      render: item => <span className="text-slate-400 font-mono text-sm">
                {item.date}
              </span>,
      sortable: true
    }, {
      key: 'description',
      header: 'Description',
      width: '35%',
      render: item => <span className="font-medium text-slate-200">
                {item.description}
              </span>,
      sortable: true
    }, {
      key: 'category',
      header: 'Category',
      width: '20%',
      render: item => <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700">
                {item.category}
              </span>,
      sortable: true
    }, {
      key: 'amount',
      header: 'Amount',
      width: '15%',
      render: item => <div className={`flex items-center font-medium ${item.type === 'Income' ? 'text-emerald-400' : 'text-slate-200'}`}>
                {item.type === 'Income' ? '+' : '-'}
                {item.amount}
              </div>,
      sortable: true
    }, {
      key: 'type',
      header: 'Type',
      width: '10%',
      render: item => <div className={`flex items-center gap-1 text-xs ${item.type === 'Income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {item.type === 'Income' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                {item.type}
              </div>,
      sortable: true
    }]} />
    </div>;
}