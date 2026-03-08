import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProfile, VocabularyItem, StudySession, Recommendation } from './types';
import { addDays, differenceInDays, isSameDay, parseISO } from 'date-fns';
import { Language, translations } from '../lib/translations';

interface AppState {
  profile: UserProfile;
  vocabulary: VocabularyItem[];
  sessions: StudySession[];
  recommendations: Recommendation[];
  language: Language;
}

interface AppContextType extends AppState {
  updateProfile: (profile: Partial<UserProfile>) => void;
  addVocabulary: (item: Omit<VocabularyItem, 'id' | 'dateAdded' | 'reviewCount'>) => void;
  logSession: (minutes: number, notes?: string) => void;
  toggleRecommendation: (id: string) => void;
  setRecommendations: (recs: Recommendation[]) => void;
  deleteVocabulary: (id: string) => void;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'hci_scholar_data_v1';

const INITIAL_STATE: AppState = {
  profile: {
    name: 'Yan Li',
    targetExamDate: addDays(new Date(), 150).toISOString().split('T')[0], // Default 5 months
    streak: 0,
    lastStudyDate: null,
    totalMinutes: 0,
  },
  vocabulary: [],
  sessions: [],
  recommendations: [],
  language: 'en',
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [loaded, setLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure language exists in saved state, default to 'en' if not
        if (!parsed.language) parsed.language = 'en';
        setState(parsed);
      } catch (e) {
        console.error("Failed to parse saved state", e);
      }
    } else {
      // Pre-populate with some HCI terms if no data exists
      const initialVocab: VocabularyItem[] = [
        {
          id: '1',
          word: 'Affordance',
          definition: 'The quality or property of an object that defines its possible uses or makes clear how it can or should be used.',
          example: 'A button has the affordance of pushing.',
          source: 'Don Norman',
          dateAdded: new Date().toISOString(),
          reviewCount: 0
        },
        {
          id: '2',
          word: 'Ubiquitous Computing',
          definition: 'A concept in software engineering and computer science where computing is made to appear anytime and everywhere.',
          example: 'Smart homes are a prime example of ubiquitous computing.',
          source: 'Mark Weiser',
          dateAdded: new Date().toISOString(),
          reviewCount: 0
        }
      ];
      setState(prev => ({ ...prev, vocabulary: initialVocab }));
    }
    setLoaded(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, loaded]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState(prev => ({ ...prev, profile: { ...prev.profile, ...updates } }));
  };

  const setLanguage = (lang: Language) => {
    setState(prev => ({ ...prev, language: lang }));
  };

  const addVocabulary = (item: Omit<VocabularyItem, 'id' | 'dateAdded' | 'reviewCount'>) => {
    const newItem: VocabularyItem = {
      ...item,
      id: crypto.randomUUID(),
      dateAdded: new Date().toISOString(),
      reviewCount: 0,
    };
    setState(prev => ({ ...prev, vocabulary: [newItem, ...prev.vocabulary] }));
  };

  const deleteVocabulary = (id: string) => {
    setState(prev => ({
      ...prev,
      vocabulary: prev.vocabulary.filter(v => v.id !== id)
    }));
  };

  const logSession = (minutes: number, notes?: string) => {
    const today = new Date();
    const newSession: StudySession = {
      id: crypto.randomUUID(),
      date: today.toISOString(),
      minutes,
      notes
    };

    setState(prev => {
      const lastDate = prev.profile.lastStudyDate ? parseISO(prev.profile.lastStudyDate) : null;
      let newStreak = prev.profile.streak;

      if (lastDate) {
        if (isSameDay(lastDate, today)) {
          // Already studied today, streak doesn't change
        } else if (differenceInDays(today, lastDate) === 1) {
          newStreak += 1;
        } else {
          newStreak = 1; // Reset if missed a day
        }
      } else {
        newStreak = 1;
      }

      return {
        ...prev,
        sessions: [newSession, ...prev.sessions],
        profile: {
          ...prev.profile,
          streak: newStreak,
          lastStudyDate: today.toISOString(),
          totalMinutes: prev.profile.totalMinutes + minutes
        }
      };
    });
  };

  const toggleRecommendation = (id: string) => {
    setState(prev => ({
      ...prev,
      recommendations: prev.recommendations.map(r => 
        r.id === id ? { ...r, completed: !r.completed } : r
      )
    }));
  };

  const setRecommendations = (recs: Recommendation[]) => {
    setState(prev => ({ ...prev, recommendations: recs }));
  };

  if (!loaded) return null;

  const t = translations[state.language];

  return (
    <AppContext.Provider value={{ 
      ...state, 
      updateProfile, 
      addVocabulary, 
      logSession, 
      toggleRecommendation,
      setRecommendations,
      deleteVocabulary,
      setLanguage,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
