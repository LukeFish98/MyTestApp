import React, { useEffect, useMemo, useRef } from 'react';
import {
    Animated,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';

interface InsightCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
  action?: string;
  onAction?: () => void;
}

const InsightCard: React.FC<InsightCardProps> = ({
  title,
  description,
  icon,
  color,
  action,
  onAction,
}) => {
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
      borderRadius: BorderRadius.xl,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      borderLeftWidth: 4,
      borderLeftColor: color,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    icon: {
      fontSize: FontSizes.xl,
      marginRight: Spacing.sm,
    },
    title: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      flex: 1,
    },
    description: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      lineHeight: 22,
      marginBottom: Spacing.md,
    },
    actionButton: {
      backgroundColor: color + '20',
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      alignSelf: 'flex-start',
    },
    actionText: {
      fontSize: FontSizes.sm,
      fontWeight: '600',
      color: color,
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
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      
      <Text style={styles.description}>{description}</Text>
      
      {action && onAction && (
        <TouchableOpacity style={styles.actionButton} onPress={onAction}>
          <Text style={styles.actionText}>{action}</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

export const MoodInsights: React.FC = () => {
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

  const insights = useMemo(() => {
    if (entries.length === 0) return [];

    const insights: InsightCardProps[] = [];

    // Calculate mood trends
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    });

    const recentEntries = entries.filter(entry => 
      last7Days.includes(entry.date)
    );

    const moodValues: { [key: string]: number } = {
      '😃': 5, '😐': 3, '😢': 1, '😡': 1, '😴': 2,
    };

    const recentMoodValues = recentEntries.map(entry => 
      moodValues[entry.mood] || 0
    );

    if (recentMoodValues.length > 0) {
      const averageMood = recentMoodValues.reduce((a, b) => a + b, 0) / recentMoodValues.length;
      
      if (averageMood >= 4) {
        insights.push({
          title: "Great Mood Week! 🌟",
          description: "You've been feeling really positive lately. Keep up the great work! Consider what's been making you happy and try to maintain these positive habits.",
          icon: "🌟",
          color: colors.success,
          action: "Share Achievement",
          onAction: () => console.log("Share achievement"),
        });
      } else if (averageMood <= 2) {
        insights.push({
          title: "Tough Week Detected 💙",
          description: "It looks like you've been going through a challenging time. Remember, it's okay to not be okay. Consider reaching out to friends, family, or a professional for support.",
          icon: "💙",
          color: colors.primary,
          action: "Get Support",
          onAction: () => console.log("Get support"),
        });
      }
    }

    // Streak insights
    if (streakData.currentStreak >= 7) {
      insights.push({
        title: "Consistency Champion! 🏆",
        description: `You've been tracking your mood for ${streakData.currentStreak} days straight! This consistency is helping you build self-awareness and emotional intelligence.`,
        icon: "🏆",
        color: colors.warning,
        action: "View Streak",
        onAction: () => console.log("View streak"),
      });
    }

    // Mood pattern insights
    const moodCounts: { [key: string]: number } = {};
    entries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    const mostCommonMood = Object.entries(moodCounts).reduce((a, b) => 
      moodCounts[a[0]] > moodCounts[b[0]] ? a : b
    );

    if (mostCommonMood[1] > entries.length * 0.4) {
      const moodEmoji = mostCommonMood[0];
      const moodName = {
        '😃': 'Happy',
        '😐': 'Neutral',
        '😢': 'Sad',
        '😡': 'Angry',
        '😴': 'Tired',
      }[moodEmoji] || 'Unknown';

      insights.push({
        title: `You're Often ${moodName} ${moodEmoji}`,
        description: `${moodName} appears in ${((mostCommonMood[1] / entries.length) * 100).toFixed(1)}% of your entries. This might indicate your natural emotional baseline or areas where you could focus on improvement.`,
        icon: moodEmoji,
        color: colors.moodHappy,
        action: "Analyze Pattern",
        onAction: () => console.log("Analyze pattern"),
      });
    }

    // Time-based insights
    const hourMoods: { [key: number]: string[] } = {};
    entries.forEach(entry => {
      const hour = new Date(entry.timestamp).getHours();
      if (!hourMoods[hour]) hourMoods[hour] = [];
      hourMoods[hour].push(entry.mood);
    });

    const bestHour = Object.entries(hourMoods).reduce((a, b) => {
      const aAvg = a[1].reduce((sum, mood) => sum + (moodValues[mood] || 0), 0) / a[1].length;
      const bAvg = b[1].reduce((sum, mood) => sum + (moodValues[mood] || 0), 0) / b[1].length;
      return aAvg > bAvg ? a : b;
    });

    if (bestHour[1].length >= 3) {
      const hour = parseInt(bestHour[0]);
      const timeStr = hour < 12 ? `${hour} AM` : `${hour - 12 || 12} PM`;
      
      insights.push({
        title: `Your Best Time: ${timeStr} ⏰`,
        description: `You tend to feel your best around ${timeStr}. Consider scheduling important activities or self-care during this time to maximize your positive energy.`,
        icon: "⏰",
        color: colors.secondary,
        action: "Set Reminder",
        onAction: () => console.log("Set reminder"),
      });
    }

    // Weekly pattern insights
    const dayMoods: { [key: number]: string[] } = {};
    entries.forEach(entry => {
      const day = new Date(entry.date).getDay();
      if (!dayMoods[day]) dayMoods[day] = [];
      dayMoods[day].push(entry.mood);
    });

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const bestDay = Object.entries(dayMoods).reduce((a, b) => {
      const aAvg = a[1].reduce((sum, mood) => sum + (moodValues[mood] || 0), 0) / a[1].length;
      const bAvg = b[1].reduce((sum, mood) => sum + (moodValues[mood] || 0), 0) / b[1].length;
      return aAvg > bAvg ? a : b;
    });

    if (bestDay[1].length >= 2) {
      const dayName = dayNames[parseInt(bestDay[0])];
      
      insights.push({
        title: `Your Best Day: ${dayName} 📅`,
        description: `You consistently feel better on ${dayName}s. This could be due to your weekly routine, social activities, or work schedule. Use this insight to plan your week better.`,
        icon: "📅",
        color: colors.primary,
        action: "Plan Week",
        onAction: () => console.log("Plan week"),
      });
    }

    return insights;
  }, [entries, streakData, colors]);

  if (entries.length === 0) {
    return null;
  }

  return (
    <Animated.View style={[{ opacity: fadeAnim }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {insights.map((insight, index) => (
          <InsightCard
            key={index}
            title={insight.title}
            description={insight.description}
            icon={insight.icon}
            color={insight.color}
            action={insight.action}
            onAction={insight.onAction}
          />
        ))}
      </ScrollView>
    </Animated.View>
  );
};
