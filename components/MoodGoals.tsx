import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';

interface Goal {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  type: 'streak' | 'entries' | 'positive_moods';
  icon: string;
  color: string;
  completed: boolean;
  createdAt: Date;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt: Date;
}

const GoalCard: React.FC<{
  goal: Goal;
  onComplete: (goalId: string) => void;
}> = ({ goal, onComplete }) => {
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

  const progress = Math.min(goal.current / goal.target, 1);
  const isCompleted = goal.completed || progress >= 1;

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
      borderLeftColor: goal.color,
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
    progressContainer: {
      marginBottom: Spacing.md,
    },
    progressBar: {
      height: 8,
      backgroundColor: colors.border,
      borderRadius: BorderRadius.sm,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: goal.color,
      borderRadius: BorderRadius.sm,
    },
    progressText: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: Spacing.xs,
    },
    actionButton: {
      backgroundColor: isCompleted ? colors.success : goal.color + '20',
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.md,
      alignSelf: 'flex-start',
    },
    actionText: {
      fontSize: FontSizes.sm,
      fontWeight: '600',
      color: isCompleted ? colors.surface : goal.color,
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
        <Text style={styles.icon}>{goal.icon}</Text>
        <Text style={styles.title}>{goal.title}</Text>
      </View>
      
      <Text style={styles.description}>{goal.description}</Text>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: `${progress * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {goal.current} / {goal.target} ({Math.round(progress * 100)}%)
        </Text>
      </View>

      {isCompleted && !goal.completed && (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onComplete(goal.id)}
        >
          <Text style={styles.actionText}>Claim Achievement! 🎉</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => {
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
      borderLeftColor: achievement.color,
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
      marginBottom: Spacing.sm,
    },
    unlockedAt: {
      fontSize: FontSizes.sm,
      color: colors.textTertiary,
      fontStyle: 'italic',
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
        <Text style={styles.icon}>{achievement.icon}</Text>
        <Text style={styles.title}>{achievement.title}</Text>
      </View>
      
      <Text style={styles.description}>{achievement.description}</Text>
      <Text style={styles.unlockedAt}>
        Unlocked: {achievement.unlockedAt.toLocaleDateString()}
      </Text>
    </Animated.View>
  );
};

export const MoodGoals: React.FC = () => {
  const { colors } = useTheme();
  const { entries, streakData } = useMoodJournal();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDescription, setNewGoalDescription] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');

  // Initialize default goals
  useEffect(() => {
    const defaultGoals: Goal[] = [
      {
        id: '1',
        title: '7-Day Streak',
        description: 'Track your mood for 7 consecutive days',
        target: 7,
        current: streakData.currentStreak,
        type: 'streak',
        icon: '🔥',
        color: colors.warning,
        completed: false,
        createdAt: new Date(),
      },
      {
        id: '2',
        title: '30-Day Streak',
        description: 'Track your mood for 30 consecutive days',
        target: 30,
        current: streakData.currentStreak,
        type: 'streak',
        icon: '🏆',
        color: colors.success,
        completed: false,
        createdAt: new Date(),
      },
      {
        id: '3',
        title: '100 Entries',
        description: 'Log 100 mood entries total',
        target: 100,
        current: entries.length,
        type: 'entries',
        icon: '📝',
        color: colors.primary,
        completed: false,
        createdAt: new Date(),
      },
      {
        id: '4',
        title: 'Positive Week',
        description: 'Have 5 positive moods in a week',
        target: 5,
        current: 0, // Will be calculated
        type: 'positive_moods',
        icon: '😃',
        color: colors.moodHappy,
        completed: false,
        createdAt: new Date(),
      },
    ];

    // Calculate positive moods in last week
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    });

    const positiveMoods = entries.filter(entry => 
      last7Days.includes(entry.date) && entry.mood === '😃'
    ).length;

    defaultGoals[3].current = positiveMoods;

    setGoals(defaultGoals);
  }, [entries, streakData, colors]);

  const handleCompleteGoal = (goalId: string) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId ? { ...goal, completed: true } : goal
    ));

    // Add achievement
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      const achievement: Achievement = {
        id: `achievement_${goalId}`,
        title: `Achievement Unlocked: ${goal.title}`,
        description: goal.description,
        icon: goal.icon,
        color: goal.color,
        unlockedAt: new Date(),
      };
      setAchievements(prev => [achievement, ...prev]);
    }
  };

  const handleAddGoal = () => {
    if (newGoalTitle && newGoalDescription && newGoalTarget) {
      const newGoal: Goal = {
        id: Date.now().toString(),
        title: newGoalTitle,
        description: newGoalDescription,
        target: parseInt(newGoalTarget),
        current: 0,
        type: 'entries',
        icon: '🎯',
        color: colors.primary,
        completed: false,
        createdAt: new Date(),
      };
      setGoals(prev => [newGoal, ...prev]);
      setShowAddGoal(false);
      setNewGoalTitle('');
      setNewGoalDescription('');
      setNewGoalTarget('');
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: Spacing.lg,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.lg,
    },
    title: {
      fontSize: FontSizes.xxl,
      fontWeight: '700',
      color: colors.text,
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: BorderRadius.full,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
    },
    addButtonText: {
      color: colors.surface,
      fontWeight: '600',
    },
    sectionTitle: {
      fontSize: FontSizes.xl,
      fontWeight: '700',
      color: colors.text,
      marginBottom: Spacing.md,
      marginTop: Spacing.lg,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
    },
    modalContent: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.xl,
      padding: Spacing.xl,
      width: '100%',
      maxWidth: 400,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 16,
      elevation: 16,
    },
    modalTitle: {
      fontSize: FontSizes.xl,
      fontWeight: '700',
      color: colors.text,
      marginBottom: Spacing.lg,
      textAlign: 'center',
    },
    input: {
      backgroundColor: colors.background,
      borderRadius: BorderRadius.lg,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      fontSize: FontSizes.md,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: Spacing.md,
    },
    buttonRow: {
      flexDirection: 'row',
      gap: Spacing.md,
    },
    button: {
      flex: 1,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.lg,
      alignItems: 'center',
    },
    cancelButton: {
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
    },
    saveButton: {
      backgroundColor: colors.primary,
    },
    buttonText: {
      fontSize: FontSizes.md,
      fontWeight: '600',
    },
    cancelButtonText: {
      color: colors.text,
    },
    saveButtonText: {
      color: colors.surface,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Goals & Achievements</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddGoal(true)}
          >
            <Text style={styles.addButtonText}>+ Add Goal</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Active Goals</Text>
          {goals.map(goal => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onComplete={handleCompleteGoal}
            />
          ))}

          {achievements.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Achievements</Text>
              {achievements.map(achievement => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                />
              ))}
            </>
          )}
        </ScrollView>
      </View>

      <Modal
        visible={showAddGoal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAddGoal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Goal</Text>
            
            <TextInput
              style={styles.input}
              value={newGoalTitle}
              onChangeText={setNewGoalTitle}
              placeholder="Goal title"
              placeholderTextColor={colors.textTertiary}
            />
            
            <TextInput
              style={styles.input}
              value={newGoalDescription}
              onChangeText={setNewGoalDescription}
              placeholder="Goal description"
              placeholderTextColor={colors.textTertiary}
            />
            
            <TextInput
              style={styles.input}
              value={newGoalTarget}
              onChangeText={setNewGoalTarget}
              placeholder="Target number"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
            />
            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowAddGoal(false)}
              >
                <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleAddGoal}
              >
                <Text style={[styles.buttonText, styles.saveButtonText]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
