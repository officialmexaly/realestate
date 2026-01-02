import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building, DollarSign, Users } from 'lucide-react';
interface PropertyCardProps {
  name: string;
  address: string;
  value: string;
  occupancy: number;
  status: 'Active' | 'Maintenance' | 'Review';
  image: string;
}
export function PropertyCard({
  name,
  address,
  value,
  occupancy,
  status,
  image
}: PropertyCardProps) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Maintenance':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Review':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-slate-800 text-slate-400';
    }
  };
  return <motion.div variants={{
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0
    }
  }} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-600 transition-colors cursor-pointer group" whileHover={{
    y: -4,
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  }}>
      {/* Image Header */}
      <div className="h-32 bg-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
        <img src={image} alt={name} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
        <div className={`absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-medium border z-20 ${getStatusColor(status)}`}>
          {status}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-100 mb-1 group-hover:text-blue-400 transition-colors">
          {name}
        </h3>
        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin size={14} className="mr-1" />
          <span className="truncate">{address}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          <div>
            <div className="text-xs text-slate-500 mb-1 flex items-center">
              <DollarSign size={12} className="mr-1" /> Value
            </div>
            <div className="text-sm font-medium text-slate-200">{value}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1 flex items-center">
              <Users size={12} className="mr-1" /> Occupancy
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${occupancy > 90 ? 'bg-emerald-500' : occupancy > 70 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{
                width: `${occupancy}%`
              }} />
              </div>
              <span className="text-sm font-medium text-slate-200">
                {occupancy}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>;
}