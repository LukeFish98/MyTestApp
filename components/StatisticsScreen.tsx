import React, { useEffect, useMemo, useRef } from 'react';
import {
    Animated,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';

const { width } = Dimensions.get('window');

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  color?: string;
  icon?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, color, icon }) => {
  const { colors } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      borderLeftWidth: 4,
      borderLeftColor: color || colors.primary,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    icon: {
      fontSize: FontSizes.lg,
      marginRight: Spacing.sm,
    },
    title: {
      fontSize: FontSizes.md,
      fontWeight: '600',
      color: colors.textSecondary,
    },
    value: {
      fontSize: FontSizes.xxl,
      fontWeight: '700',
      color: colors.text,
      marginBottom: Spacing.xs,
    },
    subtitle: {
      fontSize: FontSizes.sm,
      color: colors.textTertiary,
    },
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.header}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </Animated.View>
  );
};

export const StatisticsScreen: React.FC = () => {
  const { colors } = useTheme();
  const { entries, streakData } = useMoodJournal();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const statistics = useMemo(() => {
    if (entries.length === 0) {
      return {
        totalEntries: 0,
        mostFrequentMood: null,
        averageMood: null,
        currentStreak: 0,
        longestStreak: 0,
        thisMonthEntries: 0,
        moodDistribution: {},
      };
    }

    // Calculate mood distribution
    const moodCounts: { [key: string]: number } = {};
    entries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    // Find most frequent mood
    const mostFrequentMood = Object.entries(moodCounts).reduce((a, b) => 
      moodCounts[a[0]] > moodCounts[b[0]] ? a : b
    );

    // Calculate average mood (convert emojis to numbers)
    const moodValues: { [key: string]: number } = {
      '😃': 5, // Happy
      '😐': 3, // Neutral
      '😢': 1, // Sad
      '😡': 1, // Angry
      '😴': 2, // Tired
    };

    const totalMoodValue = entries.reduce((sum, entry) => 
      sum + (moodValues[entry.mood] || 0), 0
    );
    const averageMoodValue = totalMoodValue / entries.length;

    // Get mood name from average value
    const getMoodFromValue = (value: number) => {
      if (value >= 4.5) return '😃 Very Happy';
      if (value >= 3.5) return '😃 Happy';
      if (value >= 2.5) return '😐 Neutral';
      if (value >= 1.5) return '😴 Tired';
      return '😢 Sad';
    };

    // This month's entries
    const now = new Date();
    const thisMonthEntries = entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate.getMonth() === now.getMonth() && 
             entryDate.getFullYear() === now.getFullYear();
    }).length;

    return {
      totalEntries: entries.length,
      mostFrequentMood: mostFrequentMood[0],
      mostFrequentCount: mostFrequentMood[1],
      averageMood: getMoodFromValue(averageMoodValue),
      currentStreak: streakData.currentStreak,
      longestStreak: streakData.longestStreak,
      thisMonthEntries,
      moodDistribution: moodCounts,
    };
  }, [entries, streakData]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: Spacing.lg,
    },
    title: {
      fontSize: FontSizes.xxl,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      marginBottom: Spacing.xl,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: Spacing.xl,
    },
    emptyStateIcon: {
      fontSize: 64,
      marginBottom: Spacing.lg,
    },
    emptyStateTitle: {
      fontSize: FontSizes.xl,
      fontWeight: '600',
      color: colors.text,
      marginBottom: Spacing.sm,
      textAlign: 'center',
    },
    emptyStateText: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 22,
    },
  });

  if (entries.length === 0) {
    return (
      <View style={styles.container}>
        <Animated.View style={[styles.emptyState, { opacity: fadeAnim }]}>
          <Text style={styles.emptyStateIcon}>📊</Text>
          <Text style={styles.emptyStateTitle}>No Data Yet</Text>
          <Text style={styles.emptyStateText}>
            Start tracking your moods to see detailed statistics and insights about your emotional patterns.
          </Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Text style={styles.title}>Your Mood Insights</Text>
        
        <ScrollView showsVerticalScrollIndicator={false}>
          <StatCard
            title="Total Entries"
            value={statistics.totalEntries.toString()}
            subtitle="All time mood logs"
            icon="📝"
            color={colors.primary}
          />
          
          <StatCard
            title="Current Streak"
            value={`${statistics.currentStreak} days`}
            subtitle="Keep it going!"
            icon="🔥"
            color={colors.warning}
          />
          
          <StatCard
            title="Best Streak"
            value={`${statistics.longestStreak} days`}
            subtitle="Your personal record"
            icon="🏆"
            color={colors.success}
          />
          
          <StatCard
            title="This Month"
            value={statistics.thisMonthEntries.toString()}
            subtitle="Entries this month"
            icon="📅"
            color={colors.secondary}
          />
          
          <StatCard
            title="Most Common Mood"
            value={statistics.mostFrequentMood || 'N/A'}
            subtitle={`${statistics.mostFrequentCount || 0} times`}
            icon="⭐"
            color={colors.moodHappy}
          />
          
          <StatCard
            title="Average Mood"
            value={statistics.averageMood || 'N/A'}
            subtitle="Overall emotional state"
            icon="📈"
            color={colors.primary}
          />
        </ScrollView>
      </Animated.View>
    </View>
  );
};

