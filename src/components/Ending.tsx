import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, LogOut, ChevronRight } from 'lucide-react';

interface EndingProps {
  onRestart: () => void;
}

export default function Ending({ onRestart }: EndingProps) {
  const [diaryEntry, setDiaryEntry] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="flex flex-col h-full bg-pure-white p-8 justify-between text-black">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.3, 0, 0.2, 1] }}
        >
          <blockquote className="text-3xl font-black uppercase tracking-tighter leading-[0.9] impact-header">
            "WHEN LANDSCAPES ARE REBUILT,<br /> WHO CAN STILL FIND A PLACE CALLED <span className="text-flowing-accent">HOME</span>?"
          </blockquote>
          <div className="mt-8 w-16 h-1.5 bg-black mx-auto rounded-full" />
        </motion.div>

        <div className="w-full">
          {!isSubmitted ? (
            <div className="vector-panel p-8 rounded-[2.5rem] bg-panel-grey space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="w-4 h-4 text-black opacity-30" />
                <h4 className="text-[10px] font-black font-mono uppercase tracking-[0.3em] text-black/30">NEURAL ARCHIVE</h4>
              </div>
              <textarea 
                value={diaryEntry}
                onChange={(e) => setDiaryEntry(e.target.value)}
                placeholder="Log your neural experience..."
                className="w-full h-32 bg-white border border-black/5 rounded-2xl p-4 text-sm text-black font-mono focus:border-black outline-none transition-all resize-none placeholder:text-black/10"
              />
              <button
                disabled={!diaryEntry}
                onClick={() => setIsSubmitted(true)}
                className="w-full py-4 rounded-xl bg-black text-pure-white font-black font-mono text-[10px] uppercase tracking-widest hover:scale-105 transition-all disabled:opacity-20 active:scale-95 shadow-lg"
              >
                BROADCAST LOG
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="vector-panel p-10 rounded-[2.5rem] bg-white text-center space-y-4 shadow-xl"
            >
              <div className="w-12 h-12 bg-black rounded-full mx-auto flex items-center justify-center">
                <ChevronRight className="w-6 h-6 text-pure-white" />
              </div>
              <div className="space-y-1">
                <h4 className="text-black font-black uppercase tracking-widest text-lg">LOG ARCHIVED</h4>
                <p className="text-[10px] font-black font-mono text-black/30 uppercase tracking-widest leading-relaxed">Identity sequence encrypted and<br /> distributed to the collective.</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="thumb-zone space-y-6 pt-4 text-black">
        <div className="flex justify-center">
          <p className="text-[10px] font-black font-mono text-black/20 uppercase tracking-[0.6em]">END OF TRANSMISSION</p>
        </div>
        
        <button
          onClick={onRestart}
          className="group w-full py-6 rounded-3xl vector-panel bg-white flex items-center justify-center gap-4 hover:border-black transition-all active:scale-[0.98]"
        >
          <LogOut className="w-5 h-5 text-black/20 group-hover:text-black transition-colors" />
          <span className="text-xs font-black uppercase tracking-[0.5em] text-black/40 group-hover:text-black transition-colors">ABORT JOURNEY</span>
          <ChevronRight className="w-5 h-5 text-black/10 group-hover:text-black group-hover:translate-x-1 transition-all" />
        </button>
      </div>
    </div>
  );
}
