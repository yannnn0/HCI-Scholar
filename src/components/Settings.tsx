import React from 'react';
import { useApp } from '../context/AppContext';

export function Settings() {
  const { profile, updateProfile, t } = useApp();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-stone-900">{t.settings.title}</h1>
        <p className="text-stone-500">{t.settings.subtitle}</p>
      </header>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 space-y-6">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">{t.settings.displayName}</label>
          <input 
            type="text" 
            value={profile.name}
            onChange={(e) => updateProfile({ name: e.target.value })}
            className="w-full p-2 border border-stone-200 rounded-lg outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">{t.settings.targetDate}</label>
          <input 
            type="date" 
            value={profile.targetExamDate}
            onChange={(e) => updateProfile({ targetExamDate: e.target.value })}
            className="w-full p-2 border border-stone-200 rounded-lg outline-none focus:border-indigo-500"
          />
          <p className="text-xs text-stone-500 mt-2">
            {t.settings.dateHelp}
          </p>
        </div>

        <div className="pt-4 border-t border-stone-100">
          <h3 className="text-sm font-medium text-stone-900 mb-2">{t.settings.framework}</h3>
          <div className="bg-stone-50 p-4 rounded-xl text-sm text-stone-600 space-y-3">
            <p>{t.settings.phase1}</p>
            <p>{t.settings.phase2}</p>
            <p>{t.settings.phase3}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-100">
          <h3 className="text-sm font-medium text-stone-900 mb-2">{t.settings.dataMgmt}</h3>
          <button 
            onClick={() => {
              if (confirm(t.settings.confirmReset)) {
                localStorage.clear();
                window.location.reload();
              }
            }}
            className="text-red-600 text-sm hover:underline"
          >
            {t.settings.reset}
          </button>
        </div>
      </div>
    </div>
  );
}
