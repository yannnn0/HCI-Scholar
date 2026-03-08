import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateRecommendations } from '../services/ai';
import { Play, FileText, Mic, RefreshCw, CheckCircle2, ExternalLink, Timer } from 'lucide-react';
import { motion } from 'motion/react';
import { Recommendation } from '../types';
import { FocusTimer } from './FocusTimer';
import { cn } from '../lib/utils';

export function StudyPlan() {
  const { recommendations, setRecommendations, toggleRecommendation, logSession, t } = useApp();
  const [loading, setLoading] = useState(false);
  const [sessionMinutes, setSessionMinutes] = useState('');
  const [isLogging, setIsLogging] = useState(false);
  const [showTimer, setShowTimer] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const recs = await generateRecommendations("IELTS 3-4", ["HCI", "Embodied Cognition", "AI & Well-being"]);
    
    // Add IDs to the AI response
    const formattedRecs: Recommendation[] = recs.map((r: any) => ({
      ...r,
      id: crypto.randomUUID(),
      completed: false
    }));
    
    setRecommendations(formattedRecs);
    setLoading(false);
  };

  const handleLogSession = (e: React.FormEvent) => {
    e.preventDefault();
    const mins = parseInt(sessionMinutes);
    if (mins > 0) {
      logSession(mins);
      setSessionMinutes('');
      setIsLogging(false);
    }
  };

  const handleTimerSave = (minutes: number, notes: string) => {
    logSession(minutes, notes);
  };

  return (
    <div className="space-y-8">
      <FocusTimer 
        isOpen={showTimer} 
        onClose={() => setShowTimer(false)} 
        onSave={handleTimerSave} 
      />

      <header>
        <h1 className="text-2xl font-bold text-stone-900">{t.study.title}</h1>
        <p className="text-stone-500">{t.study.subtitle}</p>
      </header>

      {/* Actions Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Focus Mode Card */}
        <div className="bg-stone-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group cursor-pointer" onClick={() => setShowTimer(true)}>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Timer size={100} />
          </div>
          <h3 className="text-xl font-bold mb-2">{t.study.focusMode}</h3>
          <p className="text-stone-400 mb-4 text-sm">{t.study.focusSubtitle}</p>
          <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm">
            {t.study.openTimer}
          </button>
        </div>

        {/* Quick Log Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col justify-center">
          <h3 className="font-semibold text-lg mb-2">{t.study.quickLog}</h3>
          {isLogging ? (
            <form onSubmit={handleLogSession} className="flex gap-2">
              <input 
                type="number" 
                placeholder="Mins" 
                className="w-full p-2 border border-stone-200 rounded-lg outline-none focus:border-indigo-500"
                value={sessionMinutes}
                onChange={e => setSessionMinutes(e.target.value)}
                autoFocus
              />
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium">{t.study.save}</button>
            </form>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-stone-500">{t.study.forgot}</p>
              <button 
                onClick={() => setIsLogging(true)}
                className="text-indigo-600 font-medium text-sm hover:underline"
              >
                {t.study.manualEntry}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-stone-800">{t.study.recommended}</h2>
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="text-indigo-600 text-sm font-medium flex items-center gap-1 hover:bg-indigo-50 px-3 py-1 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            {loading ? t.study.generating : t.study.refresh}
          </button>
        </div>

        {recommendations.length === 0 ? (
          <div className="text-center py-12 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
            <p className="text-stone-500 mb-4">{t.study.noRecs}</p>
            <button 
              onClick={handleGenerate}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              {t.study.getSuggestions}
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {recommendations.map((rec) => (
              <RecommendationCard 
                key={rec.id} 
                rec={rec} 
                onToggle={() => toggleRecommendation(rec.id)} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function RecommendationCard({ rec, onToggle }: { rec: Recommendation, onToggle: () => void }) {
  const { t } = useApp();
  const Icon = rec.type === 'video' ? Play : rec.type === 'podcast' ? Mic : FileText;
  
  return (
    <motion.div 
      layout
      className={cn(
        "bg-white p-5 rounded-xl shadow-sm border transition-all",
        rec.completed ? "border-green-200 bg-green-50/30" : "border-stone-100"
      )}
    >
      <div className="flex gap-4">
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
          rec.type === 'video' ? "bg-red-100 text-red-600" :
          rec.type === 'podcast' ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"
        )}>
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <h3 className={cn("font-semibold text-stone-900 truncate", rec.completed && "line-through text-stone-400")}>
              {rec.title}
            </h3>
            <a href={rec.url} target="_blank" rel="noreferrer" className="text-stone-400 hover:text-indigo-600">
              <ExternalLink size={16} />
            </a>
          </div>
          <p className="text-sm text-stone-500 mt-1">{rec.reason}</p>
          <div className="mt-3 flex items-center gap-2">
            <button 
              onClick={onToggle}
              className={cn(
                "text-xs font-medium px-3 py-1 rounded-full border transition-colors flex items-center gap-1",
                rec.completed 
                  ? "bg-green-100 text-green-700 border-green-200" 
                  : "bg-white text-stone-500 border-stone-200 hover:border-stone-300"
              )}
            >
              <CheckCircle2 size={12} />
              {rec.completed ? t.study.completed : t.study.markDone}
            </button>
            <span className="text-xs text-stone-400 uppercase tracking-wider">{rec.type}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
