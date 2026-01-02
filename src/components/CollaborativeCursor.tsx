import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';
interface CursorProps {
  color: string;
  name: string;
  x: number;
  y: number;
}
export function CollaborativeCursor({
  color,
  name,
  x,
  y
}: CursorProps) {
  return <motion.div className="absolute pointer-events-none z-50" animate={{
    x,
    y
  }} transition={{
    type: 'spring',
    damping: 30,
    stiffness: 200
  }}>
      <MousePointer2 className="w-4 h-4" style={{
      color,
      fill: color
    }} />
      <div className="ml-4 px-2 py-0.5 rounded text-[10px] font-bold text-white whitespace-nowrap shadow-sm" style={{
      backgroundColor: color
    }}>
        {name}
      </div>
    </motion.div>;
}