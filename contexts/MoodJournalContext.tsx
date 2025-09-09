import React, { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { MoodEntry, deleteMoodEntry, getMoodEntries, getStreakData, saveMoodEntry, updateMoodEntry as updateMoodEntryInStorage } from '../utils/Storage';

interface MoodJournalContextType {
  entries: MoodEntry[];
  streakData: {
    currentStreak: number;
    longestStreak: number;
    lastEntryDate: string | null;
  };
  loading: boolean;
  addMoodEntry: (mood: string, note?: string) => Promise<void>;
  removeMoodEntry: (id: string) => Promise<void>;
  updateMoodEntry: (entry: MoodEntry) => Promise<void>;
  refreshEntries: () => Promise<void>;
}

const MoodJournalContext = createContext<MoodJournalContextType | undefined>(undefined);

export const useMoodJournal = () => {
  const context = useContext(MoodJournalContext);
  if (!context) {
    throw new Error('useMoodJournal must be used within a MoodJournalProvider');
  }
  return context;
};

interface MoodJournalProviderProps {
  children: ReactNode;
}

export const MoodJournalProvider: React.FC<MoodJournalProviderProps> = ({ children }) => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    longestStreak: 0,
    lastEntryDate: null as string | null,
  });
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [loadedEntries, loadedStreakData] = await Promise.all([
        getMoodEntries(),
        getStreakData(),
      ]);
      setEntries(loadedEntries);
      setStreakData(loadedStreakData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addMoodEntry = async (mood: string, note?: string) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await saveMoodEntry({
        date: today,
        mood,
        note,
      });
      await loadData(); // Refresh data after adding
    } catch (error) {
      console.error('Error adding mood entry:', error);
      throw error;
    }
  };

  const removeMoodEntry = async (id: string) => {
    try {
      await deleteMoodEntry(id);
      await loadData(); // Refresh data after removing
    } catch (error) {
      console.error('Error removing mood entry:', error);
      throw error;
    }
  };

  const updateMoodEntry = async (entry: MoodEntry) => {
    try {
      await updateMoodEntryInStorage(entry);
      await loadData(); // Refresh data after updating
    } catch (error) {
      console.error('Error updating mood entry:', error);
      throw error;
    }
  };

  const refreshEntries = async () => {
    await loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  const value: MoodJournalContextType = {
    entries,
    streakData,
    loading,
    addMoodEntry,
    removeMoodEntry,
    updateMoodEntry,
    refreshEntries,
  };

  return (
    <MoodJournalContext.Provider value={value}>
      {children}
    </MoodJournalContext.Provider>
  );
};

