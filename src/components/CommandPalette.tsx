import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Building2, FileText, Settings, ArrowRight, Command } from 'lucide-react';
interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}
export function CommandPalette({
  isOpen,
  onClose
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  // Reset query when opening
  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  const results = [{
    icon: <Building2 size={16} />,
    label: 'Go to Residential Portfolio',
    type: 'Navigation'
  }, {
    icon: <Building2 size={16} />,
    label: 'Go to Commercial Assets',
    type: 'Navigation'
  }, {
    icon: <FileText size={16} />,
    label: 'Create New Lease Agreement',
    type: 'Action'
  }, {
    icon: <Settings size={16} />,
    label: 'System Settings',
    type: 'Settings'
  }, {
    icon: <ArrowRight size={16} />,
    label: 'Log Out',
    type: 'Account'
  }].filter(item => item.label.toLowerCase().includes(query.toLowerCase()));
  return <AnimatePresence>
      {isOpen && <>
          {/* Backdrop */}
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />

          {/* Modal */}
          <motion.div initial={{
        opacity: 0,
        scale: 0.95,
        y: -20
      }} animate={{
        opacity: 1,
        scale: 1,
        y: 0
      }} exit={{
        opacity: 0,
        scale: 0.95,
        y: -20
      }} transition={{
        type: 'spring',
        stiffness: 300,
        damping: 30
      }} className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col">
            {/* Input */}
            <div className="flex items-center px-4 py-3 border-b border-slate-800">
              <Search className="text-slate-500 mr-3" size={20} />
              <input autoFocus type="text" placeholder="Type a command or search..." value={query} onChange={e => setQuery(e.target.value)} className="flex-1 bg-transparent border-none outline-none text-slate-200 placeholder-slate-600 text-lg" />
              <div className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-500 font-medium">
                ESC
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[300px] overflow-y-auto p-2 space-y-1">
              {results.length > 0 ? results.map((item, index) => <button key={index} className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-800 group transition-colors text-left" onClick={onClose}>
                    <div className="flex items-center gap-3">
                      <div className="text-slate-500 group-hover:text-blue-400 transition-colors">
                        {item.icon}
                      </div>
                      <span className="text-slate-300 group-hover:text-slate-100 transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-xs text-slate-600 uppercase tracking-wider font-medium">
                      {item.type}
                    </span>
                  </button>) : <div className="px-4 py-8 text-center text-slate-500">
                  No results found for "{query}"
                </div>}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Command size={12} />
                <span>Search Properties</span>
              </div>
              <div className="flex gap-3">
                <span>↑↓ to navigate</span>
                <span>↵ to select</span>
              </div>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}