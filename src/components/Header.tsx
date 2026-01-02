import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
export function Header() {
  return <header className="h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-6">
      {/* Left: Breadcrumbs or Context */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="hover:text-slate-300 cursor-pointer transition-colors">
          Portfolio
        </span>
        <span className="text-slate-700">/</span>
        <span className="text-slate-200 font-medium">Dashboard Overview</span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Search Trigger */}
        <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-md text-sm text-slate-400 hover:border-slate-600 hover:text-slate-300 transition-all group">
          <Search size={14} />
          <span>Search...</span>
          <div className="flex gap-0.5 ml-2">
            <kbd className="bg-slate-800 px-1.5 rounded text-[10px] text-slate-500 group-hover:text-slate-400 border border-slate-700">
              ⌘
            </kbd>
            <kbd className="bg-slate-800 px-1.5 rounded text-[10px] text-slate-500 group-hover:text-slate-400 border border-slate-700">
              K
            </kbd>
          </div>
        </button>

        <div className="h-4 w-px bg-slate-800" />

        <button className="text-slate-500 hover:text-slate-300 transition-colors relative">
          <Bell size={18} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-950 translate-x-1/3 -translate-y-1/3"></span>
        </button>

        <button className="text-slate-500 hover:text-slate-300 transition-colors">
          <HelpCircle size={18} />
        </button>
      </div>
    </header>;
}