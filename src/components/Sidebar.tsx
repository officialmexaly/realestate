import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, ChevronRight, Folder, LayoutDashboard, Map, Settings, Users, PieChart, Briefcase, List, Grid3x3, FileText, ClipboardList, Wrench, Truck, ClipboardCheck, DollarSign, Calculator, Receipt, BarChart3, MessageSquare, Megaphone, FolderOpen, ChevronDown } from 'lucide-react';
interface SidebarProps {
  currentView: string;
  onChangeView: (view: string) => void;
}
interface TreeItem {
  id: string;
  label: string;
  type: 'portfolio' | 'property';
  children?: TreeItem[];
}
const treeData: TreeItem[] = [{
  id: 'p1',
  label: 'Residential Portfolio',
  type: 'portfolio',
  children: [{
    id: 'prop1',
    label: 'Sunset Heights',
    type: 'property'
  }, {
    id: 'prop2',
    label: 'The Meridian',
    type: 'property'
  }, {
    id: 'prop3',
    label: 'Oakwood Commons',
    type: 'property'
  }, {
    id: 'prop4',
    label: 'Highland Park',
    type: 'property'
  }, {
    id: 'prop5',
    label: 'River View',
    type: 'property'
  }]
}, {
  id: 'p2',
  label: 'Commercial Assets',
  type: 'portfolio',
  children: [{
    id: 'prop6',
    label: 'Tech Plaza',
    type: 'property'
  }, {
    id: 'prop7',
    label: 'Downtown Hub',
    type: 'property'
  }, {
    id: 'prop8',
    label: 'Westside Office',
    type: 'property'
  }, {
    id: 'prop9',
    label: 'Innovation Center',
    type: 'property'
  }]
}, {
  id: 'p3',
  label: 'Mixed-Use Developments',
  type: 'portfolio',
  children: [{
    id: 'prop10',
    label: 'The District',
    type: 'property'
  }, {
    id: 'prop11',
    label: 'Metro Square',
    type: 'property'
  }, {
    id: 'prop12',
    label: 'Harbor Point',
    type: 'property'
  }]
}];
export function Sidebar({
  currentView,
  onChangeView
}: SidebarProps) {
  return <aside className="w-[280px] h-screen bg-slate-900 border-r border-slate-700 flex flex-col fixed left-0 top-0 z-20">
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-slate-800">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3 shadow-glow">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <span className="font-semibold text-slate-100 tracking-tight">
          PropStack
        </span>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6 no-scrollbar">
        {/* Main Navigation */}
        <div className="space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={currentView === 'dashboard'} onClick={() => onChangeView('dashboard')} />
          <NavItem icon={<List size={18} />} label="Properties" active={currentView === 'properties' || currentView === 'property-detail'} onClick={() => onChangeView('properties')} />
          <NavItem icon={<Grid3x3 size={18} />} label="Units" active={currentView === 'units'} onClick={() => onChangeView('units')} />
          <NavItem icon={<Users size={18} />} label="Tenants" active={currentView === 'tenants'} onClick={() => onChangeView('tenants')} />
          <NavItem icon={<FileText size={18} />} label="Leases" active={currentView === 'leases'} onClick={() => onChangeView('leases')} />
          <NavItem icon={<ClipboardList size={18} />} label="Applications" active={currentView === 'applications'} onClick={() => onChangeView('applications')} badge={12} />
        </div>

        {/* Operations */}
        <NavSection label="Operations">
          <NavItem icon={<Wrench size={18} />} label="Maintenance" active={currentView === 'maintenance'} onClick={() => onChangeView('maintenance')} badge={8} />
          <NavItem icon={<Truck size={18} />} label="Vendors" active={currentView === 'vendors'} onClick={() => onChangeView('vendors')} />
          <NavItem icon={<ClipboardCheck size={18} />} label="Inspections" active={currentView === 'inspections'} onClick={() => onChangeView('inspections')} />
          <NavItem icon={<Map size={18} />} label="Floor Plans" active={currentView === 'floorplan'} onClick={() => onChangeView('floorplan')} />
        </NavSection>

        {/* Financial */}
        <NavSection label="Financial">
          <NavItem icon={<DollarSign size={18} />} label="Rent Roll" active={currentView === 'rentroll'} onClick={() => onChangeView('rentroll')} />
          <NavItem icon={<Calculator size={18} />} label="Accounting" active={currentView === 'accounting'} onClick={() => onChangeView('accounting')} />
          <NavItem icon={<Receipt size={18} />} label="Invoices" active={currentView === 'invoices'} onClick={() => onChangeView('invoices')} />
          <NavItem icon={<BarChart3 size={18} />} label="Reports" active={currentView === 'reports'} onClick={() => onChangeView('reports')} />
        </NavSection>

        {/* Communication */}
        <NavSection label="Communication">
          <NavItem icon={<MessageSquare size={18} />} label="Messages" active={currentView === 'messages'} onClick={() => onChangeView('messages')} badge={5} />
          <NavItem icon={<Megaphone size={18} />} label="Announcements" active={currentView === 'announcements'} onClick={() => onChangeView('announcements')} />
          <NavItem icon={<FolderOpen size={18} />} label="Documents" active={currentView === 'documents'} onClick={() => onChangeView('documents')} />
        </NavSection>

        {/* Portfolios */}
        <NavSection label="Portfolios" collapsible defaultOpen={false}>
          <div className="space-y-1">
            {treeData.map(item => <TreeGroup key={item.id} item={item} />)}
          </div>
        </NavSection>

        {/* System */}
        <NavSection label="System">
          <NavItem icon={<PieChart size={18} />} label="Analytics" active={currentView === 'analytics'} onClick={() => onChangeView('analytics')} />
          <NavItem icon={<Settings size={18} />} label="Settings" active={currentView === 'settings'} onClick={() => onChangeView('settings')} />
          <NavItem icon={<Briefcase size={18} />} label="Team" active={currentView === 'team'} onClick={() => onChangeView('team')} />
        </NavSection>
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-slate-200 truncate">
              Alex Morgan
            </div>
            <div className="text-xs text-slate-500 truncate">
              Head of Property
            </div>
          </div>
        </div>
      </div>
    </aside>;
}
function NavSection({
  label,
  children,
  collapsible = false,
  defaultOpen = true
}: {
  label: string;
  children: React.ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return <div>
      <div className={`px-3 mb-2 flex items-center justify-between ${collapsible ? 'cursor-pointer hover:text-slate-300' : ''}`} onClick={() => collapsible && setIsOpen(!isOpen)}>
        <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </div>
        {collapsible && <motion.div animate={{
        rotate: isOpen ? 0 : -90
      }} transition={{
        duration: 0.2
      }}>
            <ChevronDown size={12} className="text-slate-500" />
          </motion.div>}
      </div>
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: 'auto',
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.2
      }} className="space-y-1 overflow-hidden">
            {children}
          </motion.div>}
      </AnimatePresence>
    </div>;
}
function NavItem({
  icon,
  label,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: number;
}) {
  return <motion.button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors relative group ${active ? 'text-blue-400 bg-slate-800/50' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'}`} whileHover={{
    x: 4
  }} transition={{
    type: 'spring',
    stiffness: 400,
    damping: 30
  }}>
      {active && <motion.div layoutId="activeNav" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-500 rounded-r-full" />}
      <span className={active ? 'text-blue-500' : 'text-slate-500 group-hover:text-slate-400'}>
        {icon}
      </span>
      <span className="font-medium flex-1 text-left">{label}</span>
      {badge && <span className="bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
          {badge}
        </span>}
    </motion.button>;
}
function TreeGroup({
  item
}: {
  item: TreeItem;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return <div className="select-none">
      <motion.button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 transition-colors group" whileHover={{
      x: 4
    }}>
        <motion.span animate={{
        rotate: isOpen ? 90 : 0
      }} transition={{
        duration: 0.2
      }}>
          <ChevronRight size={14} />
        </motion.span>
        <Folder size={14} className="text-slate-500 group-hover:text-slate-400" />
        <span className="truncate">{item.label}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && item.children && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: 'auto',
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.2,
        ease: 'easeInOut'
      }} className="overflow-hidden">
            <div className="pl-9 py-1 space-y-1 border-l border-slate-800 ml-4">
              {item.children.map(child => <motion.button key={child.id} className="w-full text-left px-2 py-1 text-sm text-slate-500 hover:text-slate-300 transition-colors truncate block" whileHover={{
            x: 4
          }}>
                  {child.label}
                </motion.button>)}
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
}