import React from 'react';
import { motion } from 'framer-motion';
interface TabGroupProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}
export function TabGroup({
  tabs,
  activeTab,
  onChange
}: TabGroupProps) {
  return <div className="flex items-center gap-6 border-b border-slate-800 mb-6">
      {tabs.map(tab => {
      const isActive = activeTab === tab;
      return <button key={tab} onClick={() => onChange(tab)} className={`relative pb-3 text-sm font-medium transition-colors ${isActive ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'}`}>
            {tab}
            {isActive && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30
        }} />}
          </button>;
    })}
    </div>;
}