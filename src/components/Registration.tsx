import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserIdentity } from '../types';
import { Bird, Dog, Fish, Eye, Wind, Zap } from 'lucide-react';

interface RegistrationProps {
  onComplete: (identity: UserIdentity) => void;
}

const IDENTITIES = [
  { name: 'Grey Falcon', icon: Bird, code: 'GF-204', agility: 90, perception: 85, endurance: 60 },
  { name: 'Silver Wolf', icon: Dog, code: 'SW-108', agility: 70, perception: 80, endurance: 95 },
  { name: 'Glowing Salmon', icon: Fish, code: 'GS-033', agility: 65, perception: 95, endurance: 80 },
];

export default function Registration({ onComplete }: RegistrationProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [code, setCode] = useState('');

  const current = IDENTITIES[selectedIndex];

  return (
    <div className="flex flex-col h-full bg-pure-white p-6 pt-12">
      <header className="mb-8 pl-1 text-black">
        <p className="text-[10px] font-black font-mono opacity-30 uppercase tracking-[0.4em] mb-1">Step 01</p>
        <h2 className="text-3xl font-black uppercase tracking-tighter impact-header leading-none mb-2">ESTABLISH<br /> IDENTITY</h2>
        <div className="h-1.5 w-12 bg-black rounded-full" />
      </header>

      {/* Profile Selection - Horizontal Grid */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {IDENTITIES.map((id, index) => (
          <button
            key={id.name}
            onClick={() => setSelectedIndex(index)}
            className={`relative min-h-[100px] rounded-3xl flex flex-col items-center justify-center transition-all ${index === selectedIndex ? 'bg-black floating-card scale-105' : 'vector-panel opacity-40 hover:opacity-80'}`}
          >
            <id.icon className={`w-8 h-8 mb-2 ${index === selectedIndex ? 'text-pure-white' : 'text-black'}`} />
            <span className={`text-[8px] font-black uppercase tracking-widest text-center px-1 ${index === selectedIndex ? 'text-pure-white' : 'text-black/60'}`}>
              {id.name.split(' ')[1]}
            </span>
          </button>
        ))}
      </div>

      {/* Identity Card */}
      <motion.div 
        key={current.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 vector-panel p-6 rounded-[2.5rem] space-y-8 flex flex-col transition-colors border-black/5"
      >
        <div className="space-y-1">
          <p className="text-[10px] font-black font-mono text-black/30 uppercase tracking-[0.2em]">Neural Profile</p>
          <h3 className="text-3xl font-black text-black uppercase tracking-tighter leading-tight">{current.name}</h3>
        </div>

        <div className="space-y-8 flex-1">
          <div className="space-y-3">
            <label className="text-[9px] font-black font-mono text-black/30 uppercase tracking-widest pl-1">Access Code</label>
            <input 
              type="text" 
              placeholder={current.code}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full bg-white border border-black/10 rounded-2xl p-4 text-black font-mono text-sm focus:border-black outline-none transition-all placeholder:text-black/10"
            />
          </div>

          <div className="space-y-5">
            <StatRow label="Agility" value={current.agility} icon={Wind} />
            <StatRow label="Perception" value={current.perception} icon={Eye} />
            <StatRow label="Endurance" value={current.endurance} icon={Zap} />
          </div>
        </div>
      </motion.div>

      {/* Thumb Zone Button */}
      <div className="thumb-zone pt-6">
        <button
          onClick={() => onComplete({
            name: current.name,
            code: code || current.code,
            stats: { 
              agility: current.agility, 
              perception: current.perception, 
              endurance: current.endurance 
            },
            icon: current.name.split(' ')[1].toLowerCase()
          })}
          className="w-full h-18 rounded-3xl bg-black text-pure-white font-black uppercase tracking-[0.4em] text-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          CONFIRM IDENTITY
        </button>
      </div>
    </div>
  );
}

function StatRow({ label, value, icon: Icon }: { label: string, value: number, icon: any }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end mb-1">
        <span className="flex items-center gap-2 text-[9px] font-black font-mono uppercase text-black/30 tracking-widest">
          <Icon className="w-3 h-3" /> {label}
        </span>
        <span className="text-xs font-black font-mono text-black">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ scaleX: value / 100 }}
          style={{ originX: 0 }}
          transition={{ duration: 1, ease: [0.3, 0, 0.2, 1] }}
          className="h-full bg-black w-full"
        />
      </div>
    </div>
  );
}
