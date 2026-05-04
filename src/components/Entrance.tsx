import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';

interface EntranceProps {
  onEnter: () => void;
}

export default function Entrance({ onEnter }: EntranceProps) {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHolding) {
      interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 2, 100));
      }, 30);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isHolding]);

  useEffect(() => {
    if (progress >= 100) {
      onEnter();
    }
  }, [progress, onEnter]);

  return (
    <div className="flex flex-col items-center justify-between h-full bg-pure-white p-8 pt-24 text-hydraulic-dark">
      <div className="text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.3, 0, 0.2, 1] }}
        >
          <h1 className="text-5xl font-black tracking-tighter uppercase leading-[0.8] mb-4 impact-header">
            THE<br />INVISIBLE<br />JOURNEY
          </h1>
          <p className="text-flowing-accent font-black font-mono text-[10px] uppercase tracking-[0.4em]">
            WATER • STEEL • IDENTITY
          </p>
        </motion.div>
      </div>

      <div className="thumb-zone flex flex-col items-center gap-12 w-full">
        <motion.div 
          className="relative w-56 h-56 flex items-center justify-center"
          animate={isHolding ? { scale: 1.05 } : { scale: 1 }}
          transition={{ ease: [0.3, 0, 0.2, 1] }}
        >
          <svg className="absolute inset-0 w-full h-full transform -rotate-90 pointer-events-none select-none">
            <circle
              cx="112"
              cy="112"
              r="100"
              stroke="black"
              strokeWidth="1"
              fill="transparent"
              className="opacity-5"
            />
            <motion.circle
              cx="112"
              cy="112"
              r="100"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 100}
              animate={{ strokeDashoffset: (2 * Math.PI * 100) * (1 - progress / 100) }}
              className="text-flowing-accent"
            />
          </svg>

          <button
            onPointerDown={() => setIsHolding(true)}
            onPointerUp={() => setIsHolding(false)}
            onPointerLeave={() => setIsHolding(false)}
            className={`relative z-10 w-44 h-44 rounded-full flex items-center justify-center transition-all duration-500 overflow-hidden touch-none ${isHolding ? 'bg-flowing-accent shadow-lg' : 'vector-panel hover:border-flowing-accent/30'}`}
          >
            <span className={`font-black text-xl tracking-tighter uppercase leading-none text-center ${isHolding ? 'text-pure-white' : 'text-black'}`}>
              HOLD TO<br />ENTER
            </span>
            {isHolding && (
              <motion.div 
                className="absolute inset-0 bg-white/10"
                initial={{ scale: 0 }}
                animate={{ scale: 2 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </button>
        </motion.div>
        
        <div className="space-y-2 text-center">
          <p className="text-black/20 font-black font-mono text-[8px] uppercase tracking-[0.5em]">
            NEURAL SCAN: {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
}
