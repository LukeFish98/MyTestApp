import React, { useEffect, useRef, useState } from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';
import { MoodEntry } from '../utils/Storage';

const { width } = Dimensions.get('window');

interface MonthlyCalendarProps {
  onDateSelect?: (date: string) => void;
}

export const MonthlyCalendar: React.FC<MonthlyCalendarProps> = ({ onDateSelect }) => {
  const { colors } = useTheme();
  const { entries } = useMoodJournal();
  const [currentDate, setCurrentDate] = useState(new Date());
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const getMoodForDate = (day: number): MoodEntry | null => {
    if (!day) return null;
    
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateString = date.toISOString().split('T')[0];
    
    return entries.find(entry => entry.date === dateString) || null;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days = getDaysInMonth(currentDate);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.lg,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.lg,
    },
    monthTitle: {
      fontSize: FontSizes.xl,
      fontWeight: '700',
      color: colors.text,
    },
    navButton: {
      padding: Spacing.sm,
      borderRadius: BorderRadius.sm,
      backgroundColor: colors.background,
    },
    navButtonText: {
      fontSize: FontSizes.lg,
      color: colors.primary,
      fontWeight: '600',
    },
    dayNamesRow: {
      flexDirection: 'row',
      marginBottom: Spacing.sm,
    },
    dayName: {
      flex: 1,
      textAlign: 'center',
      fontSize: FontSizes.sm,
      fontWeight: '600',
      color: colors.textSecondary,
      marginBottom: Spacing.sm,
    },
    calendarGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    dayCell: {
      width: (width - Spacing.lg * 2 - Spacing.lg * 2 - Spacing.sm * 6) / 7,
      height: (width - Spacing.lg * 2 - Spacing.lg * 2 - Spacing.sm * 6) / 7,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    dayText: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
    },
    dayTextCurrent: {
      color: colors.text,
      fontWeight: '600',
    },
    moodDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginTop: 2,
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: Spacing.xl,
    },
    emptyStateText: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });

  const getMoodColor = (mood: string) => {
    const moodColors: { [key: string]: string } = {
      '😃': colors.moodHappy,
      '😐': colors.moodNeutral,
      '😢': colors.moodSad,
      '😡': colors.moodAngry,
      '😴': colors.moodTired,
    };
    return moodColors[mood] || colors.textSecondary;
  };

  const today = new Date();
  const isCurrentMonth = currentDate.getMonth() === today.getMonth() && 
                        currentDate.getFullYear() === today.getFullYear();

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigateMonth('prev')}
          activeOpacity={0.7}
        >
          <Text style={styles.navButtonText}>‹</Text>
        </TouchableOpacity>
        
        <Text style={styles.monthTitle}>
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </Text>
        
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigateMonth('next')}
          activeOpacity={0.7}
        >
          <Text style={styles.navButtonText}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dayNamesRow}>
        {dayNames.map((day) => (
          <Text key={day} style={styles.dayName}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.calendarGrid}>
        {days.map((day, index) => {
          const moodEntry = getMoodForDate(day);
          const isToday = isCurrentMonth && day === today.getDate();
          
          return (
            <TouchableOpacity
              key={index}
              style={styles.dayCell}
              onPress={() => day && onDateSelect?.(`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`)}
              activeOpacity={0.7}
            >
              {day && (
                <>
                  <Text
                    style={[
                      styles.dayText,
                      isToday && styles.dayTextCurrent,
                    ]}
                  >
                    {day}
                  </Text>
                  {moodEntry && (
                    <View
                      style={[
                        styles.moodDot,
                        { backgroundColor: getMoodColor(moodEntry.mood) },
                      ]}
                    />
                  )}
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {entries.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            No mood entries yet. Start tracking to see your calendar!
          </Text>
        </View>
      )}
    </Animated.View>
  );
};

