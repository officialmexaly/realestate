import React from 'react';
import { Folder, FileText, Download, MoreHorizontal } from 'lucide-react';
const documents = [{
  id: 1,
  name: 'Lease Agreement Template.pdf',
  type: 'PDF',
  size: '2.4 MB',
  date: 'May 20, 2023'
}, {
  id: 2,
  name: 'Property Rules & Regulations.docx',
  type: 'DOCX',
  size: '1.1 MB',
  date: 'May 15, 2023'
}, {
  id: 3,
  name: 'Move-in Checklist.pdf',
  type: 'PDF',
  size: '0.8 MB',
  date: 'May 10, 2023'
}, {
  id: 4,
  name: 'Insurance Policy 2023.pdf',
  type: 'PDF',
  size: '5.6 MB',
  date: 'Jan 01, 2023'
}];
const folders = ['Leases', 'Inspections', 'Legal', 'Financial', 'Maintenance'];
export function Documents() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Documents
          </h1>
          <p className="text-slate-500">
            Centralized file storage and management.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          Upload File
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        {folders.map(folder => <div key={folder} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-3 hover:bg-slate-800/50 cursor-pointer transition-colors group">
            <Folder size={24} className="text-blue-500 group-hover:text-blue-400" />
            <span className="font-medium text-slate-300">{folder}</span>
          </div>)}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Size
              </th>
              <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Date Modified
              </th>
              <th className="px-6 py-4 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {documents.map(doc => <tr key={doc.id} className="hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-slate-400" />
                    <span className="text-slate-200 font-medium">
                      {doc.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-400">{doc.type}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{doc.size}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{doc.date}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download size={16} />
                  </button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
}