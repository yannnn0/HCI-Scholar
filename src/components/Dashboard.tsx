import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { differenceInDays, parseISO } from 'date-fns';
import { motion } from 'motion/react';
import { TrendingUp, Clock, Book, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const { profile, vocabulary, sessions, t } = useApp();
  
  const daysLeft = differenceInDays(parseISO(profile.targetExamDate), new Date());
  
  // Prepare chart data (last 7 days)
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const minutes = sessions
      .filter(s => s.date.startsWith(dateStr))
      .reduce((acc, curr) => acc + curr.minutes, 0);
    return {
      name: d.toLocaleDateString('en-US', { weekday: 'short' }),
      minutes
    };
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-stone-900">{t.dashboard.welcome.replace('{name}', profile.name)}</h1>
        <p className="text-stone-500">{t.dashboard.subtitle}</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard 
          icon={<Calendar className="text-blue-500" />}
          label={t.dashboard.daysLeft}
          value={daysLeft.toString()}
          subtext={t.dashboard.untilExam}
        />
        <StatCard 
          icon={<TrendingUp className="text-orange-500" />}
          label={t.dashboard.streak}
          value={profile.streak.toString()}
          subtext={t.dashboard.daysRow}
        />
        <StatCard 
          icon={<Clock className="text-indigo-500" />}
          label={t.dashboard.totalTime}
          value={Math.round(profile.totalMinutes / 60).toString()}
          subtext={t.dashboard.hoursStudied}
        />
        <StatCard 
          icon={<Book className="text-emerald-500" />}
          label={t.dashboard.vocabulary}
          value={vocabulary.length.toString()}
          subtext={t.dashboard.wordsCollected}
        />
      </div>

      {/* Weekly Progress */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        <h3 className="text-lg font-semibold mb-4 text-stone-800">{t.dashboard.weeklyActivity}</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#78716c' }} 
              />
              <Tooltip 
                cursor={{ fill: '#f5f5f4' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar 
                dataKey="minutes" 
                fill="#4f46e5" 
                radius={[4, 4, 0, 0]} 
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Focus */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold mb-2">{t.dashboard.todaysGoal}</h3>
            <p className="text-indigo-100 mb-4">
              {t.dashboard.goalText}
            </p>
            <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-indigo-50 transition-colors">
              {t.dashboard.startSession}
            </button>
          </div>
          <div className="hidden sm:block opacity-80">
            <TrendingUp size={64} />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, subtext }: { icon: React.ReactNode, label: string, value: string, subtext: string }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-white p-4 rounded-xl shadow-sm border border-stone-100"
    >
      <div className="flex items-center gap-2 mb-2 opacity-80">
        {icon}
        <span className="text-xs font-medium uppercase tracking-wider text-stone-400">{label}</span>
      </div>
      <div className="text-2xl font-bold text-stone-900">{value}</div>
      <div className="text-xs text-stone-500">{subtext}</div>
    </motion.div>
  );
}
