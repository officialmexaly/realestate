import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { CollaborativeCursor } from './CollaborativeCursor';
import { FloorPlanSidebar } from './FloorPlanSidebar';
export function FloorPlanCanvas() {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [layers, setLayers] = useState([{
    id: 'walls',
    name: 'Walls & Structure',
    visible: true
  }, {
    id: 'furniture',
    name: 'Furniture',
    visible: true
  }, {
    id: 'electrical',
    name: 'Electrical',
    visible: false
  }, {
    id: 'plumbing',
    name: 'Plumbing',
    visible: false
  }, {
    id: 'zones',
    name: 'Occupancy Zones',
    visible: true
  }]);
  // Mock cursors
  const [cursors, setCursors] = useState([{
    id: 1,
    name: 'Sarah Chen',
    color: '#F59E0B',
    x: 200,
    y: 150
  }, {
    id: 2,
    name: 'Mike Ross',
    color: '#EC4899',
    x: 400,
    y: 300
  }]);
  // Animate mock cursors randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setCursors(prev => prev.map(cursor => ({
        ...cursor,
        x: cursor.x + (Math.random() - 0.5) * 100,
        y: cursor.y + (Math.random() - 0.5) * 100
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = -e.deltaY * 0.001;
      setScale(s => Math.min(Math.max(0.5, s + delta), 3));
    } else {
      setPosition(p => ({
        x: p.x - e.deltaX,
        y: p.y - e.deltaY
      }));
    }
  };
  const toggleLayer = (id: string) => {
    setLayers(prev => prev.map(l => l.id === id ? {
      ...l,
      visible: !l.visible
    } : l));
  };
  return <div className="relative w-full h-full bg-slate-950 overflow-hidden cursor-grab active:cursor-grabbing">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
      backgroundImage: `linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)`,
      backgroundSize: `${20 * scale}px ${20 * scale}px`,
      backgroundPosition: `${position.x}px ${position.y}px`
    }} />

      {/* Canvas Content */}
      <motion.div ref={containerRef} className="w-full h-full flex items-center justify-center" onWheel={handleWheel} drag dragConstraints={containerRef} dragElastic={0.1} onDragStart={() => setIsDragging(true)} onDragEnd={() => setIsDragging(false)} style={{
      x: position.x,
      y: position.y,
      scale
    }}>
        {/* Mock Floor Plan SVG */}
        <div className="w-[800px] h-[600px] bg-slate-900 border-2 border-slate-700 rounded-sm relative shadow-2xl">
          {/* Walls Layer */}
          {layers.find(l => l.id === 'walls')?.visible && <>
              <div className="absolute top-10 left-10 right-10 bottom-10 border-4 border-slate-600" />
              <div className="absolute top-10 left-1/3 bottom-10 w-2 bg-slate-600" />
              <div className="absolute top-1/2 left-10 right-10 h-2 bg-slate-600" />

              {/* Room Labels */}
              <div className="absolute top-20 left-20 text-slate-500 font-mono text-xs">
                OFFICE 101
              </div>
              <div className="absolute top-20 right-20 text-slate-500 font-mono text-xs">
                CONFERENCE A
              </div>
              <div className="absolute bottom-20 left-20 text-slate-500 font-mono text-xs">
                LOBBY
              </div>
              <div className="absolute bottom-20 right-20 text-slate-500 font-mono text-xs">
                KITCHEN
              </div>
            </>}

          {/* Furniture Layer */}
          {layers.find(l => l.id === 'furniture')?.visible && <>
              <div className="absolute top-32 left-32 w-20 h-10 bg-slate-800 border border-slate-700 rounded" />
              <div className="absolute top-32 right-32 w-40 h-20 bg-slate-800 border border-slate-700 rounded-full" />
              <div className="absolute bottom-32 left-32 w-32 h-32 bg-slate-800 border border-slate-700 rounded-lg" />
            </>}

          {/* Zones Layer */}
          {layers.find(l => l.id === 'zones')?.visible && <>
              <div className="absolute top-12 left-12 w-48 h-48 bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded">
                  OCCUPIED
                </span>
              </div>
              <div className="absolute top-12 right-12 w-48 h-48 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <span className="text-amber-500 text-xs font-bold bg-amber-500/10 px-2 py-1 rounded">
                  MAINTENANCE
                </span>
              </div>
            </>}
        </div>
      </motion.div>

      {/* Cursors Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{
        transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
        transformOrigin: 'center'
      }}>
          {cursors.map(cursor => <CollaborativeCursor key={cursor.id} {...cursor} />)}
        </div>
      </div>

      {/* Controls */}
      <FloorPlanSidebar layers={layers} onToggleLayer={toggleLayer} />

      <div className="absolute bottom-6 right-6 flex items-center gap-2">
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-1 shadow-lg flex items-center gap-1">
          <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors">
            <ZoomOut size={20} />
          </button>
          <span className="w-12 text-center text-xs font-mono text-slate-400">
            {Math.round(scale * 100)}%
          </span>
          <button onClick={() => setScale(s => Math.min(3, s + 0.1))} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors">
            <ZoomIn size={20} />
          </button>
          <div className="w-px h-4 bg-slate-700 mx-1" />
          <button onClick={() => {
          setScale(1);
          setPosition({
            x: 0,
            y: 0
          });
        }} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors">
            <Maximize size={20} />
          </button>
        </div>
      </div>
    </div>;
}