import React from 'react';
import { Layers, Eye, EyeOff, Ruler, Type, MousePointer2 } from 'lucide-react';
interface FloorPlanSidebarProps {
  layers: {
    id: string;
    name: string;
    visible: boolean;
  }[];
  onToggleLayer: (id: string) => void;
}
export function FloorPlanSidebar({
  layers,
  onToggleLayer
}: FloorPlanSidebarProps) {
  return <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
      {/* Tools */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-1 shadow-lg flex flex-col gap-1">
        <button className="p-2 text-blue-400 bg-blue-500/10 rounded transition-colors" title="Select">
          <MousePointer2 size={20} />
        </button>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors" title="Measure">
          <Ruler size={20} />
        </button>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors" title="Add Text">
          <Type size={20} />
        </button>
      </div>

      {/* Layers Panel */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-lg w-48">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
          <Layers size={14} />
          Layers
        </div>
        <div className="space-y-1">
          {layers.map(layer => <button key={layer.id} onClick={() => onToggleLayer(layer.id)} className="w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-800 group transition-colors">
              <span className="text-sm text-slate-300">{layer.name}</span>
              <span className="text-slate-500 group-hover:text-slate-300">
                {layer.visible ? <Eye size={14} /> : <EyeOff size={14} />}
              </span>
            </button>)}
        </div>
      </div>
    </div>;
}