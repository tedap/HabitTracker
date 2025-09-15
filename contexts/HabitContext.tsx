import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, HabitEntry, HabitStats } from '@/types/habit';

interface HabitState {
  habits: Habit[];
  entries: HabitEntry[];
  loading: boolean;
}

type HabitAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_HABITS'; payload: Habit[] }
  | { type: 'ADD_HABIT'; payload: Habit }
  | { type: 'UPDATE_HABIT'; payload: Habit }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'SET_ENTRIES'; payload: HabitEntry[] }
  | { type: 'ADD_ENTRY'; payload: HabitEntry }
  | { type: 'UPDATE_ENTRY'; payload: HabitEntry }
  | { type: 'TOGGLE_ENTRY'; payload: { habitId: string; date: string } };

const initialState: HabitState = {
  habits: [],
  entries: [],
  loading: true,
};

function habitReducer(state: HabitState, action: HabitAction): HabitState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_HABITS':
      return { ...state, habits: action.payload };
    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.payload] };
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload.id ? action.payload : habit
        ),
      };
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload),
        entries: state.entries.filter(entry => entry.habitId !== action.payload),
      };
    case 'SET_ENTRIES':
      return { ...state, entries: action.payload };
    case 'ADD_ENTRY':
      return { ...state, entries: [...state.entries, action.payload] };
    case 'UPDATE_ENTRY':
      return {
        ...state,
        entries: state.entries.map(entry =>
          entry.id === action.payload.id ? action.payload : entry
        ),
      };
    case 'TOGGLE_ENTRY':
      const { habitId, date } = action.payload;
      const existingEntry = state.entries.find(
        entry => entry.habitId === habitId && entry.date === date
      );
      
      if (existingEntry) {
        return {
          ...state,
          entries: state.entries.map(entry =>
            entry.id === existingEntry.id
              ? { ...entry, completed: !entry.completed, completedAt: !entry.completed ? new Date() : undefined }
              : entry
          ),
        };
      } else {
        const newEntry: HabitEntry = {
          id: `${habitId}-${date}-${Date.now()}`,
          habitId,
          date,
          completed: true,
          completedAt: new Date(),
        };
        return { ...state, entries: [...state.entries, newEntry] };
      }
    default:
      return state;
  }
}

interface HabitContextType {
  state: HabitState;
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt'>) => void;
  updateHabit: (habit: Habit) => void;
  deleteHabit: (habitId: string) => void;
  toggleHabitEntry: (habitId: string, date: string) => void;
  getHabitStats: (habitId: string) => HabitStats;
  getHabitEntriesForDate: (habitId: string, date: string) => HabitEntry[];
  isHabitCompletedToday: (habitId: string) => boolean;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(habitReducer, initialState);

  // Load data from AsyncStorage on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save data to AsyncStorage whenever state changes
  useEffect(() => {
    if (!state.loading) {
      saveData();
    }
  }, [state.habits, state.entries, state.loading]);

  const loadData = async () => {
    try {
      const [habitsData, entriesData] = await Promise.all([
        AsyncStorage.getItem('habits'),
        AsyncStorage.getItem('habitEntries'),
      ]);

      if (habitsData) {
        const habits = JSON.parse(habitsData).map((habit: any) => ({
          ...habit,
          createdAt: new Date(habit.createdAt),
        }));
        dispatch({ type: 'SET_HABITS', payload: habits });
      }

      if (entriesData) {
        const entries = JSON.parse(entriesData).map((entry: any) => ({
          ...entry,
          completedAt: entry.completedAt ? new Date(entry.completedAt) : undefined,
        }));
        dispatch({ type: 'SET_ENTRIES', payload: entries });
      }
    } catch (error) {
      console.error('Error loading habit data:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const saveData = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem('habits', JSON.stringify(state.habits)),
        AsyncStorage.setItem('habitEntries', JSON.stringify(state.entries)),
      ]);
    } catch (error) {
      console.error('Error saving habit data:', error);
    }
  };

  const addHabit = (habitData: Omit<Habit, 'id' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: `habit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
    };
    dispatch({ type: 'ADD_HABIT', payload: newHabit });
  };

  const updateHabit = (habit: Habit) => {
    dispatch({ type: 'UPDATE_HABIT', payload: habit });
  };

  const deleteHabit = (habitId: string) => {
    dispatch({ type: 'DELETE_HABIT', payload: habitId });
  };

  const toggleHabitEntry = (habitId: string, date: string) => {
    dispatch({ type: 'TOGGLE_ENTRY', payload: { habitId, date } });
  };

  const getHabitEntriesForDate = (habitId: string, date: string): HabitEntry[] => {
    return state.entries.filter(
      entry => entry.habitId === habitId && entry.date === date
    );
  };

  const isHabitCompletedToday = (habitId: string): boolean => {
    const today = new Date().toISOString().split('T')[0];
    const todayEntry = state.entries.find(
      entry => entry.habitId === habitId && entry.date === today && entry.completed
    );
    return !!todayEntry;
  };

  const getHabitStats = (habitId: string): HabitStats => {
    const habit = state.habits.find(h => h.id === habitId);
    if (!habit) {
      return {
        habitId,
        totalCompletions: 0,
        currentStreak: 0,
        longestStreak: 0,
        weeklyProgress: 0,
        monthlyProgress: 0,
      };
    }

    const habitEntries = state.entries.filter(entry => entry.habitId === habitId && entry.completed);
    const totalCompletions = habitEntries.length;

    // Calculate current streak
    const sortedEntries = habitEntries
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    let currentStreak = 0;
    const today = new Date();
    for (let i = 0; i < sortedEntries.length; i++) {
      const entryDate = new Date(sortedEntries[i].date);
      const daysDiff = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === i) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Calculate longest streak
    let longestStreak = 0;
    let tempStreak = 0;
    let lastDate: Date | null = null;
    
    for (const entry of sortedEntries) {
      const entryDate = new Date(entry.date);
      if (lastDate) {
        const daysDiff = Math.floor((lastDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
        if (daysDiff === 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      } else {
        tempStreak = 1;
      }
      lastDate = entryDate;
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    // Calculate weekly progress
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const weekEntries = habitEntries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate >= startOfWeek;
    });
    const weeklyProgress = (weekEntries.length / habit.targetFrequency) * 100;

    // Calculate monthly progress
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthEntries = habitEntries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate >= startOfMonth;
    });
    const monthlyTarget = Math.ceil(habit.targetFrequency * 4.33); // Approximate weeks in a month
    const monthlyProgress = (monthEntries.length / monthlyTarget) * 100;

    return {
      habitId,
      totalCompletions,
      currentStreak,
      longestStreak,
      weeklyProgress: Math.min(weeklyProgress, 100),
      monthlyProgress: Math.min(monthlyProgress, 100),
    };
  };

  const value: HabitContextType = {
    state,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitEntry,
    getHabitStats,
    getHabitEntriesForDate,
    isHabitCompletedToday,
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
}
