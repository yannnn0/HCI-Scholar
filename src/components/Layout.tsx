import React from 'react';
import { LayoutDashboard, BookOpen, CheckCircle, Settings as SettingsIcon, Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const { profile, language, setLanguage, t } = useApp();

  const navItems = [
    { id: 'dashboard', label: t.app.dashboard, icon: LayoutDashboard },
    { id: 'study', label: t.app.study, icon: CheckCircle },
    { id: 'vocab', label: t.app.vocab, icon: BookOpen },
    { id: 'settings', label: t.app.settings, icon: SettingsIcon },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold font-mono">
              HCI
            </div>
            <span className="font-semibold text-lg tracking-tight">{t.app.name}</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-stone-100 text-stone-600 transition-colors"
            >
              <Languages size={16} />
              <span className="font-medium">{language === 'en' ? '中文' : 'EN'}</span>
            </button>
            <div className="hidden sm:flex items-center gap-1 px-3 py-1 bg-orange-50 text-orange-700 rounded-full border border-orange-100">
              <span className="font-bold">🔥 {profile.streak}</span>
              <span className="text-xs uppercase tracking-wider">{t.app.streak}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-6 pb-24 sm:pb-6">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 sm:hidden pb-safe z-20">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors",
                  isActive ? "text-indigo-600" : "text-stone-400 hover:text-stone-600"
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Navigation (Sidebar-like but top for this layout) */}
      <div className="hidden sm:block fixed top-20 left-[max(0px,calc(50%-48rem))] w-48 p-4">
         <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-stone-600 hover:bg-stone-100"
                )}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
         </nav>
      </div>
    </div>
  );
}
