import AsyncStorage from '@react-native-async-storage/async-storage';

// Types for mood entries
export interface MoodEntry {
  id: string;
  date: string; // YYYY-MM-DD format
  mood: string; // emoji
  note?: string;
  timestamp: number;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastEntryDate: string | null;
}

// Storage keys
const MOOD_ENTRIES_KEY = 'mood_entries';
const STREAK_DATA_KEY = 'streak_data';

/**
 * Save a mood entry to AsyncStorage
 */
export const saveMoodEntry = async (entry: Omit<MoodEntry, 'id' | 'timestamp'>): Promise<void> => {
  try {
    const existingEntries = await getMoodEntries();
    const newEntry: MoodEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    
    const updatedEntries = [newEntry, ...existingEntries];
    await AsyncStorage.setItem(MOOD_ENTRIES_KEY, JSON.stringify(updatedEntries));
    
    // Update streak data
    await updateStreakData(entry.date);
  } catch (error) {
    console.error('Error saving mood entry:', error);
    throw error;
  }
};

/**
 * Update an existing mood entry
 */
export const updateMoodEntry = async (updatedEntry: MoodEntry): Promise<void> => {
  try {
    const existingEntries = await getMoodEntries();
    const updatedEntries = existingEntries.map(entry =>
      entry.id === updatedEntry.id ? updatedEntry : entry
    );
    await AsyncStorage.setItem(MOOD_ENTRIES_KEY, JSON.stringify(updatedEntries));

    // Recalculate streak data in case a date was changed
    await calculateStreakData();
  } catch (error) {
    console.error('Error updating mood entry:', error);
    throw error;
  }
};

/**
 * Get all mood entries from AsyncStorage
 */
export const getMoodEntries = async (): Promise<MoodEntry[]> => {
  try {
    const entries = await AsyncStorage.getItem(MOOD_ENTRIES_KEY);
    return entries ? JSON.parse(entries) : [];
  } catch (error) {
    console.error('Error getting mood entries:', error);
    return [];
  }
};

/**
 * Delete a mood entry by ID
 */
export const deleteMoodEntry = async (id: string): Promise<void> => {
  try {
    const existingEntries = await getMoodEntries();
    const updatedEntries = existingEntries.filter(entry => entry.id !== id);
    await AsyncStorage.setItem(MOOD_ENTRIES_KEY, JSON.stringify(updatedEntries));
    
    // Recalculate streak data after deletion
    await calculateStreakData();
  } catch (error) {
    console.error('Error deleting mood entry:', error);
    throw error;
  }
};

/**
 * Get mood entries for a specific date
 */
export const getMoodEntriesForDate = async (date: string): Promise<MoodEntry[]> => {
  try {
    const allEntries = await getMoodEntries();
    return allEntries.filter(entry => entry.date === date);
  } catch (error) {
    console.error('Error getting mood entries for date:', error);
    return [];
  }
};

/**
 * Get streak data
 */
export const getStreakData = async (): Promise<StreakData> => {
  try {
    const streakData = await AsyncStorage.getItem(STREAK_DATA_KEY);
    return streakData ? JSON.parse(streakData) : { currentStreak: 0, longestStreak: 0, lastEntryDate: null };
  } catch (error) {
    console.error('Error getting streak data:', error);
    return { currentStreak: 0, longestStreak: 0, lastEntryDate: null };
  }
};

/**
 * Update streak data when a new entry is added
 */
const updateStreakData = async (entryDate: string): Promise<void> => {
  try {
    const currentStreakData = await getStreakData();
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    let newCurrentStreak = currentStreakData.currentStreak;
    let newLongestStreak = currentStreakData.longestStreak;
    
    if (entryDate === today) {
      if (currentStreakData.lastEntryDate === yesterday || currentStreakData.lastEntryDate === today) {
        // Continue streak
        newCurrentStreak = currentStreakData.currentStreak + (currentStreakData.lastEntryDate === today ? 0 : 1);
      } else if (currentStreakData.lastEntryDate === null) {
        // First entry
        newCurrentStreak = 1;
      } else {
        // Reset streak
        newCurrentStreak = 1;
      }
      
      newLongestStreak = Math.max(newCurrentStreak, newLongestStreak);
    }
    
    const updatedStreakData: StreakData = {
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak,
      lastEntryDate: entryDate,
    };
    
    await AsyncStorage.setItem(STREAK_DATA_KEY, JSON.stringify(updatedStreakData));
  } catch (error) {
    console.error('Error updating streak data:', error);
  }
};

/**
 * Recalculate streak data from all entries
 */
const calculateStreakData = async (): Promise<void> => {
  try {
    const entries = await getMoodEntries();
    const uniqueDates = [...new Set(entries.map(entry => entry.date))].sort();
    
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let lastDate: string | null = null;
    
    const today = new Date().toISOString().split('T')[0];
    
    for (let i = 0; i < uniqueDates.length; i++) {
      const currentDate = uniqueDates[i];
      const prevDate = i > 0 ? uniqueDates[i - 1] : null;
      
      if (prevDate) {
        const currentDateObj = new Date(currentDate);
        const prevDateObj = new Date(prevDate);
        const diffTime = currentDateObj.getTime() - prevDateObj.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      } else {
        tempStreak = 1;
      }
      
      lastDate = currentDate;
    }
    
    longestStreak = Math.max(longestStreak, tempStreak);
    
    // Check if today is in the streak
    if (lastDate === today) {
      currentStreak = tempStreak;
    } else {
      currentStreak = 0;
    }
    
    const streakData: StreakData = {
      currentStreak,
      longestStreak,
      lastEntryDate: lastDate,
    };
    
    await AsyncStorage.setItem(STREAK_DATA_KEY, JSON.stringify(streakData));
  } catch (error) {
    console.error('Error calculating streak data:', error);
  }
};

/**
 * Clear all data (useful for testing)
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(MOOD_ENTRIES_KEY);
    await AsyncStorage.removeItem(STREAK_DATA_KEY);
  } catch (error) {
    console.error('Error clearing all data:', error);
    throw error;
  }
};

