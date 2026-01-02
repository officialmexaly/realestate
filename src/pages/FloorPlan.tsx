import React, { useState } from 'react';
import { TabGroup } from '../components/TabGroup';
import { FloorPlanCanvas } from '../components/FloorPlanCanvas';
import { Building, Layers, MessageSquare, History, Grid3x3 } from 'lucide-react';
interface Unit {
  id: string;
  number: string;
  type: string;
  sqft: number;
  status: 'Occupied' | 'Vacant' | 'Maintenance';
  tenant?: string;
  rent: string;
}
const mockUnits: Unit[] = [{
  id: '1',
  number: '101',
  type: '1B/1B',
  sqft: 750,
  status: 'Occupied',
  tenant: 'Sarah Chen',
  rent: '$2,400'
}, {
  id: '2',
  number: '102',
  type: '2B/2B',
  sqft: 1100,
  status: 'Vacant',
  rent: '$3,200'
}, {
  id: '3',
  number: '201',
  type: 'Studio',
  sqft: 500,
  status: 'Occupied',
  tenant: 'Mike Ross',
  rent: '$1,800'
}, {
  id: '4',
  number: '202',
  type: '1B/1B',
  sqft: 800,
  status: 'Maintenance',
  rent: '$2,600'
}];
export function FloorPlan() {
  const [activeTab, setActiveTab] = useState('Overview');
  return <div className="h-[calc(100vh-3.5rem)] w-full flex flex-col">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900 px-8 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-100 tracking-tight">
              Floor Plans
            </h1>
            <p className="text-slate-500 text-sm">
              Interactive property layouts and unit management
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
              Export PDF
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/20">
              Edit Layout
            </button>
          </div>
        </div>

        <TabGroup tabs={['Overview', 'Units', 'Utilities', 'Annotations', 'History']} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* Content */}
      <div className="flex-1 relative">
        {activeTab === 'Overview' && <FloorPlanCanvas />}

        {activeTab === 'Units' && <div className="p-8 max-w-[1400px] mx-auto">
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-900/50 border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Unit
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Sq Ft
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Tenant
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Rent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {mockUnits.map(unit => <tr key={unit.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400">
                            <Grid3x3 size={16} />
                          </div>
                          <span className="font-medium text-slate-200">
                            {unit.number}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300">
                        {unit.type}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300">
                        {unit.sqft.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${unit.status === 'Occupied' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : unit.status === 'Vacant' ? 'bg-slate-700/30 text-slate-400 border-slate-600/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                          {unit.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300">
                        {unit.tenant || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-200">
                        {unit.rent}
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>}

        {activeTab === 'Utilities' && <div className="p-8 max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Layers size={20} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-200">
                    Electrical
                  </h3>
                </div>
                <p className="text-slate-400 text-sm mb-4">
                  Main panel: 200A service, 24 circuits
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Panel Location</span>
                    <span className="text-slate-300">Utility Room</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Last Inspection</span>
                    <span className="text-slate-300">Jan 2023</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Layers size={20} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-200">
                    Plumbing
                  </h3>
                </div>
                <p className="text-slate-400 text-sm mb-4">
                  Copper piping, PEX distribution
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Water Main</span>
                    <span className="text-slate-300">1.5" Copper</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Last Inspection</span>
                    <span className="text-slate-300">Mar 2023</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Layers size={20} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-200">HVAC</h3>
                </div>
                <p className="text-slate-400 text-sm mb-4">
                  Central air, gas furnace
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">System Type</span>
                    <span className="text-slate-300">Split System</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Last Service</span>
                    <span className="text-slate-300">Apr 2023</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <Layers size={20} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-200">
                    Fire Safety
                  </h3>
                </div>
                <p className="text-slate-400 text-sm mb-4">
                  Sprinkler system, smoke detectors
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">System Status</span>
                    <span className="text-emerald-400">Active</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Last Test</span>
                    <span className="text-slate-300">May 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </div>}

        {activeTab === 'Annotations' && <div className="p-8 max-w-[1400px] mx-auto">
            <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <MessageSquare size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-slate-200">
                          Unit 101 - Renovation Note
                        </h4>
                        <span className="text-xs text-slate-500">
                          2 days ago
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm">
                        Kitchen cabinets need replacement. Tenant requested
                        modern finishes.
                      </p>
                      <div className="mt-3 flex gap-2">
                        <span className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded">
                          Renovation
                        </span>
                        <span className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded">
                          Unit 101
                        </span>
                      </div>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>}

        {activeTab === 'History' && <div className="p-8 max-w-[1400px] mx-auto">
            <div className="space-y-4">
              {[{
            action: 'Layout updated',
            user: 'Alex Morgan',
            date: '2 days ago',
            description: 'Modified Unit 102 dimensions'
          }, {
            action: 'Annotation added',
            user: 'Sarah Chen',
            date: '1 week ago',
            description: 'Added renovation note for Unit 101'
          }, {
            action: 'Floor plan created',
            user: 'System',
            date: '2 weeks ago',
            description: 'Initial floor plan imported'
          }].map((item, i) => <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                      <History size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-slate-200">
                          {item.action}
                        </h4>
                        <span className="text-xs text-slate-500">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm mb-2">
                        {item.description}
                      </p>
                      <span className="text-xs text-slate-500">
                        by {item.user}
                      </span>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>}
      </div>
    </div>;
}