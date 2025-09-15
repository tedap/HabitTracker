export interface Habit {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  targetFrequency: number; // times per week
  createdAt: Date;
  isActive: boolean;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
  notes?: string;
  completedAt?: Date;
}

export interface HabitStats {
  habitId: string;
  totalCompletions: number;
  currentStreak: number;
  longestStreak: number;
  weeklyProgress: number; // percentage of target frequency achieved this week
  monthlyProgress: number; // percentage of target frequency achieved this month
}

export interface WeeklyProgress {
  week: string; // YYYY-WW format
  completions: number;
  target: number;
  percentage: number;
}
