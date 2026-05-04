import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Wind, Eye, Waves, Ear } from 'lucide-react';

interface SelectionProps {
  onSelect: (habitat: string) => void;
}

const HABITATS = [
  { 
    id: 'pristine', 
    name: 'Pristine Shelter', 
    status: 'Secluded | Secure', 
    color: 'text-pristine-accent', 
    desc: 'The most well-preserved natural ecosystem. A sanctuary for established species.' 
  },
  { 
    id: 'flowing', 
    name: 'Flowing Life', 
    status: 'Dynamic | Sensitive', 
    color: 'text-flowing-accent', 
    desc: 'Sensitive aqueous paths affected by sediment and seasonal migration.' 
  },
  { 
    id: 'energy', 
    name: 'Energy Core', 
    status: 'Density | Risk', 
    color: 'text-energy-accent', 
    desc: 'Highly concentrated energy and architecture dominated by human activity.' 
  },
  { 
    id: 'settlement', 
    name: 'Symbiont Zone', 
    status: 'Human Coexistence', 
    color: 'text-settlement-accent', 
    desc: 'Interactive buffer zone where humans and nature coexist.' 
  },
  { 
    id: 'highlands', 
    name: 'Highlands', 
    status: 'Extreme | Scarcity', 
    color: 'text-highlands-accent', 
    desc: 'Highest elevation area with harsh climates and stringent selection.' 
  },
];

const SENSORY_MODES = [
  { id: 'olfactory', icon: Wind, label: 'Olfactory', activeColor: 'bg-blue-500' },
  { id: 'visual', icon: Eye, label: 'Visual', activeColor: 'bg-red-500' },
  { id: 'haptic', icon: Waves, label: 'Haptic', activeColor: 'bg-green-500' },
  { id: 'auditory', icon: Ear, label: 'Auditory', activeColor: 'bg-yellow-500' },
];

export default function Selection({ onSelect }: SelectionProps) {
  const [selectedSensor, setSelectedSensor] = useState('visual');

  return (
    <div className="flex flex-col h-full bg-pure-white p-6 pt-12">
      <header className="mb-8 pl-1 text-black">
        <p className="text-[10px] font-black font-mono opacity-30 uppercase tracking-[0.4em] mb-1">Step 02</p>
        <h2 className="text-3xl font-black uppercase tracking-tighter impact-header leading-none mb-2">
          NAVIGATE THE<br /> LANDSCAPE
        </h2>
        <div className="h-1.5 w-12 bg-black rounded-full" />
      </header>

      {/* Habitat Tiles - Scrollable mid-section */}
      <div className="flex-1 space-y-4 overflow-y-auto pr-1 pb-4 custom-scrollbar">
        {HABITATS.map((habitat, index) => (
          <motion.button
            key={habitat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, ease: [0.3, 0, 0.2, 1] }}
            onClick={() => onSelect(habitat.id)}
            className="w-full bg-panel-grey border-black/5 border p-5 rounded-3xl text-left transition-all hover:scale-[1.01] active:scale-[0.98] outline-none group floating-card"
          >
            <div className="flex flex-col gap-1 mb-2">
              <span className={`text-[9px] font-black uppercase tracking-widest ${habitat.color}`}>
                {habitat.status}
              </span>
              <h3 className="font-black uppercase tracking-tighter text-2xl text-black group-hover:translate-x-1 transition-transform">
                {habitat.name}
              </h3>
            </div>
            <p className="text-[11px] text-black/40 font-mono leading-relaxed line-clamp-1">
              {habitat.desc}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Thumb Zone Interaction Area */}
      <div className="thumb-zone flex flex-col gap-6 pt-4">
        {/* Sensory Bar with solid color blocks */}
        <div className="grid grid-cols-4 gap-2">
          {SENSORY_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setSelectedSensor(mode.id)}
              className={`relative overflow-hidden min-h-[56px] rounded-2xl flex flex-col items-center justify-center transition-all ${selectedSensor === mode.id ? `${mode.activeColor} shadow-lg scale-105` : 'vector-panel opacity-40 hover:opacity-100'}`}
            >
              <mode.icon className={`w-5 h-5 mb-1 ${selectedSensor === mode.id ? 'text-pure-white' : 'text-black'}`} />
              <span className={`text-[7px] font-black tracking-widest ${selectedSensor === mode.id ? 'text-pure-white' : 'text-black/40'}`}>
                {mode.label}
              </span>
            </button>
          ))}
        </div>

        {/* Sensory Prompt Card */}
        <motion.div 
          layout
          className="p-4 rounded-3xl vector-panel relative overflow-hidden flex items-center gap-4 bg-white"
        >
          <div className="flex-shrink-0 text-flowing-accent">
            <Waves className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-black/60 font-mono leading-tight uppercase">
              <span className="text-black font-black">Haptic Pulse:</span> Ground vibrations detected at frequency 12Hz...
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
