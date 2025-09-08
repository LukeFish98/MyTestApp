import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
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
import { GradientBackground } from './GradientBackground';
import { MoodSelector } from './MoodSelector';
import { NoteInput } from './NoteInput';
import { StreakCounter } from './StreakCounter';

export const HomeScreen: React.FC = () => {
  const { colors } = useTheme();
  const { addMoodEntry, loading } = useMoodJournal();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleMoodSelect = async (mood: string) => {
    setSelectedMood(mood);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleSubmit = async () => {
    if (!selectedMood) {
      Alert.alert('Select a Mood', 'Please select a mood before saving your entry.');
      return;
    }

    try {
      setIsSubmitting(true);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      await addMoodEntry(selectedMood, note.trim() || undefined);
      
      // Reset form
      setSelectedMood(null);
      setNote('');
      
      // Success haptic feedback
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Show success feedback
      Alert.alert('Success!', 'Your mood has been saved.', [{ text: 'OK' }]);
    } catch (error) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', 'Failed to save your mood. Please try again.');
      console.error('Error submitting mood:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      paddingHorizontal: Spacing.lg,
      paddingTop: Spacing.xl,
    },
    header: {
      alignItems: 'center',
      marginBottom: Spacing.xl,
    },
    dateText: {
      fontSize: FontSizes.xl,
      color: colors.text,
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: Spacing.lg,
    },
    scrollContent: {
      flexGrow: 1,
    },
    submitButton: {
      backgroundColor: colors.primary,
      borderRadius: BorderRadius.xl,
      paddingVertical: Spacing.lg,
      paddingHorizontal: Spacing.xl,
      alignItems: 'center',
      marginBottom: Spacing.xl,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 16,
      elevation: 12,
    },
    submitButtonDisabled: {
      backgroundColor: colors.textSecondary,
      shadowOpacity: 0,
      elevation: 0,
    },
    submitButtonText: {
      color: colors.surface,
      fontSize: FontSizes.lg,
      fontWeight: '700',
    },
  });

  return (
    <GradientBackground style={styles.container}>
      <View style={styles.content}>
        <Animated.View 
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.dateText}>{today}</Text>
          <StreakCounter />
        </Animated.View>

        <ScrollView 
          style={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: Spacing.xl }}
        >
          <MoodSelector
            selectedMood={selectedMood}
            onMoodSelect={handleMoodSelect}
          />

          <NoteInput
            value={note}
            onChangeText={setNote}
            placeholder="Add a thought or reflection…"
            maxLength={200}
          />
        </ScrollView>

        <TouchableOpacity
          style={[
            styles.submitButton,
            (!selectedMood || isSubmitting) && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={!selectedMood || isSubmitting || loading}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Saving...' : 'Save My Mood'}
          </Text>
        </TouchableOpacity>
      </View>
    </GradientBackground>
  );
};
