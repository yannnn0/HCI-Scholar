import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useApp } from '../context/AppContext';

interface FocusTimerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (minutes: number, notes: string) => void;
  initialNotes?: string;
}

export function FocusTimer({ isOpen, onClose, onSave, initialNotes = '' }: FocusTimerProps) {
  const { t } = useApp();
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [notes, setNotes] = useState(initialNotes);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const handleSave = () => {
    const minutes = Math.ceil(seconds / 60);
    if (minutes > 0) {
      onSave(minutes, notes);
      reset();
      onClose();
    } else {
      onClose();
    }
  };

  if (!isOpen) return null;

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/95 flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
          <h2 className="font-bold text-stone-800 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            {t.timer.title}
          </h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
            <X size={24} />
          </button>
        </div>

        {/* Timer Display */}
        <div className="p-12 flex flex-col items-center justify-center bg-stone-900 text-white">
          <div className="text-8xl font-mono font-bold tracking-tighter tabular-nums">
            {formatTime(seconds)}
          </div>
          <div className="flex gap-6 mt-8">
            <button 
              onClick={toggle}
              className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center transition-all",
                isActive ? "bg-stone-700 hover:bg-stone-600" : "bg-indigo-600 hover:bg-indigo-500"
              )}
            >
              {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
            </button>
            <button 
              onClick={reset}
              className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 text-stone-400 hover:text-white transition-all"
            >
              <RotateCcw size={24} />
            </button>
          </div>
        </div>

        {/* Notes Area */}
        <div className="flex-1 p-6 bg-white flex flex-col min-h-[200px]">
          <label className="text-sm font-medium text-stone-500 mb-2 uppercase tracking-wider">
            {t.timer.transcript}
          </label>
          <textarea 
            className="flex-1 w-full p-4 bg-stone-50 border border-stone-200 rounded-xl resize-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-mono text-sm"
            placeholder={t.timer.placeholder}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-end">
          <button 
            onClick={handleSave}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Save size={18} />
            {t.timer.save}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
