import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserIdentity } from '../types';
import { AlertTriangle, Map, Users, Thermometer, TreePine, Navigation, Wind, Eye, Waves, Ear } from 'lucide-react';

interface DashboardProps {
  identity: UserIdentity | null;
  habitat: string | null;
  onEnd: () => void;
}

export default function Dashboard({ identity, habitat, onEnd }: DashboardProps) {
  const [pressure, setPressure] = useState(72);
  const [neighbors, setNeighbors] = useState(12);

  const themeMap: Record<string, { bg: string, accent: string, text: string, ring: string }> = {
    pristine: { bg: 'bg-pure-white', accent: 'text-pristine-accent', text: 'text-pristine-accent', ring: 'var(--color-pristine-accent)' },
    flowing: { bg: 'bg-pure-white', accent: 'text-flowing-accent', text: 'text-flowing-accent', ring: 'var(--color-flowing-accent)' },
    energy: { bg: 'bg-pure-white', accent: 'text-energy-accent', text: 'text-energy-accent', ring: 'var(--color-energy-accent)' },
    settlement: { bg: 'bg-pure-white', accent: 'text-settlement-accent', text: 'text-settlement-accent', ring: 'var(--color-settlement-accent)' },
    highlands: { bg: 'bg-pure-white', accent: 'text-highlands-accent', text: 'text-highlands-accent', ring: 'var(--color-highlands-accent)' },
  };

  const currentTheme = habitat ? themeMap[habitat] : themeMap.flowing;

  useEffect(() => {
    const timer = setInterval(() => {
      setPressure(p => Math.min(100, Math.max(0, p + (Math.random() * 2 - 0.8))));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`flex flex-col h-full overflow-hidden transition-colors duration-1000 ${currentTheme.bg} relative`}>
      {/* Top Telemetry Header - Compact */}
      <div className="p-6 pt-12 grid grid-cols-2 gap-3 text-black">
        <div className="vector-panel p-4 rounded-3xl bg-white">
          <div className="flex items-center gap-2 mb-1 opacity-20">
            <Navigation className="w-3 h-3" />
            <span className="text-[8px] font-black uppercase tracking-widest">Altitude</span>
          </div>
          <p className="text-2xl font-black font-mono">1,200<span className="text-[10px] ml-1 opacity-20">M</span></p>
        </div>
        <div className="vector-panel p-4 rounded-3xl bg-white">
          <div className="flex items-center gap-2 mb-1 opacity-20">
            <TreePine className="w-3 h-3" />
            <span className="text-[8px] font-black uppercase tracking-widest">Flora</span>
          </div>
          <p className="text-2xl font-black font-mono">15<span className="text-[10px] ml-1 opacity-20">%</span></p>
        </div>
      </div>

      {/* Primary Status Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative px-6">
        <motion.div 
          className="w-56 h-56 rounded-full flex flex-col items-center justify-center relative p-8 text-center"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: [0.3, 0, 0.2, 1] }}
        >
          {/* Progress Ring - Vector Style */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="112"
              cy="112"
              r="100"
              stroke="#000000"
              strokeWidth="0.5"
              fill="transparent"
              strokeDasharray="4, 12"
              className="opacity-10"
            />
            <motion.circle
              cx="112"
              cy="112"
              r="100"
              stroke={pressure > 85 ? '#EF4444' : 'currentColor'}
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 100}
              animate={{ strokeDashoffset: (2 * Math.PI * 100) * (1 - pressure / 100) }}
              className={`${currentTheme.accent} transition-colors`}
            />
          </svg>
          
          <span className="text-[10px] font-black uppercase text-black/30 tracking-widest mb-1 impact-header">Pressure</span>
          <h3 className={`text-6xl font-black font-mono tracking-tighter transition-colors duration-500 ${pressure > 85 ? 'text-red-500 animate-pulse' : 'text-black'}`}>
            {Math.round(pressure)}
          </h3>
          <span className={`text-[8px] font-black uppercase mt-3 px-3 py-1 rounded-full border-1.5 ${pressure > 85 ? 'border-red-500 text-red-500' : 'border-black/10 text-black/30'}`}>
            {pressure > 85 ? 'WARNING' : 'STABLE'}
          </span>
        </motion.div>

        {/* Neighbors readout */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-10 flex items-center gap-3 px-5 py-2 rounded-full vector-panel bg-white"
        >
          <div className={`w-2 h-2 rounded-full ${currentTheme.accent.replace('text-', 'bg-')}`} />
          <p className="text-[9px] font-black font-mono text-black/40 uppercase tracking-widest">
            SIMILAR SIGNALS: <span className="text-black font-black">{neighbors}</span>
          </p>
        </motion.div>
      </div>

      {/* Thumb Zone - Alerts & Map */}
      <div className="thumb-zone p-6 space-y-4 pt-10">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-4 p-5 rounded-[2rem] vector-panel bg-white"
        >
          <div className="bg-black p-2.5 rounded-2xl text-white">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-[10px] font-black text-black uppercase tracking-widest leading-none">Status Alert</h4>
            <p className="text-[11px] text-black/40 font-mono leading-tight">Environmental dissonance detected at Sector 4.</p>
          </div>
        </motion.div>

        <button
          onClick={onEnd}
          className="w-full py-5 rounded-[2rem] bg-black text-white flex items-center justify-center gap-3 group transition-all active:scale-[0.98] outline-none shadow-xl"
        >
          <Map className="w-5 h-5 transition-transform group-active:scale-90" />
          <span className="text-sm font-black uppercase tracking-[0.2em]">LOCATE PATH</span>
        </button>

        {/* Sensory Indicator Footer */}
        <div className="flex justify-around items-center pt-2 px-10">
          <Wind className={`w-4 h-4 opacity-20 ${currentTheme.accent} cursor-pointer hover:opacity-100 transition-opacity`} />
          <Eye className={`w-4 h-4 opacity-100 ${currentTheme.accent} cursor-pointer hover:opacity-100 transition-opacity`} />
          <Waves className={`w-4 h-4 opacity-20 ${currentTheme.accent} cursor-pointer hover:opacity-100 transition-opacity`} />
          <Ear className={`w-4 h-4 opacity-20 ${currentTheme.accent} cursor-pointer hover:opacity-100 transition-opacity`} />
        </div>
      </div>
    </div>
  );
}
