export interface VocabularyItem {
  id: string;
  word: string;
  definition: string;
  example: string;
  source: string;
  dateAdded: string;
  reviewCount: number;
}

export interface StudySession {
  id: string;
  date: string;
  minutes: number;
  notes?: string;
}

export interface Recommendation {
  id: string;
  title: string;
  type: 'video' | 'podcast' | 'paper';
  url: string;
  reason: string; // Why it fits the user
  completed: boolean;
}

export interface UserProfile {
  name: string;
  targetExamDate: string; // YYYY-MM-DD
  streak: number;
  lastStudyDate: string | null;
  totalMinutes: number;
}
