export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface WeekendPlan {
  day1: {
    morning: string;
    afternoon: string;
    evening: string;
    focus: string;
    song: string;
  };
  day2: {
    morning: string;
    afternoon: string;
    evening: string;
    focus: string;
    song: string;
  };
  summary: string;
}

export type AppState = 'CHAT' | 'ANALYZING' | 'RESULT';
