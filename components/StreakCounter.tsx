import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';

export const StreakCounter: React.FC = () => {
  const { colors } = useTheme();
  const { streakData } = useMoodJournal();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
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
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      marginBottom: Spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    fireIcon: {
      fontSize: FontSizes.lg,
      marginRight: Spacing.sm,
    },
    title: {
      fontSize: FontSizes.md,
      fontWeight: '600',
      color: colors.text,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: FontSizes.xl,
      fontWeight: '700',
      color: colors.primary,
      marginBottom: Spacing.xs,
    },
    statLabel: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      fontWeight: '500',
    },
    divider: {
      width: 1,
      height: 40,
      backgroundColor: colors.border,
      marginHorizontal: Spacing.md,
    },
    encouragement: {
      fontSize: FontSizes.sm,
      color: colors.textTertiary,
      fontStyle: 'italic',
      textAlign: 'center',
      marginTop: Spacing.sm,
    },
  });

  const getEncouragement = () => {
    if (streakData.currentStreak === 0) {
      return "Start your mood tracking journey today!";
    } else if (streakData.currentStreak < 7) {
      return "Great start! Keep it up!";
    } else if (streakData.currentStreak < 30) {
      return "Amazing consistency! You're building a great habit!";
    } else {
      return "Incredible! You're a mood tracking champion!";
    }
  };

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
        <Text style={styles.fireIcon}>🔥</Text>
        <Text style={styles.title}>Your Streak</Text>
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{streakData.currentStreak}</Text>
          <Text style={styles.statLabel}>Current</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{streakData.longestStreak}</Text>
          <Text style={styles.statLabel}>Best</Text>
        </View>
      </View>
      
      <Text style={styles.encouragement}>{getEncouragement()}</Text>
    </Animated.View>
  );
};

