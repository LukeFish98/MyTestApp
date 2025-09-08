import * as Haptics from 'expo-haptics';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useTheme } from '../contexts/ThemeContext';

const { width } = Dimensions.get('window');

const MOODS = [
  { emoji: '😃', label: 'Happy', color: '#F59E0B', description: 'Feeling great!' },
  { emoji: '😐', label: 'Neutral', color: '#6B7280', description: 'Just okay' },
  { emoji: '😢', label: 'Sad', color: '#3B82F6', description: 'Feeling down' },
  { emoji: '😡', label: 'Angry', color: '#EF4444', description: 'Frustrated' },
  { emoji: '😴', label: 'Tired', color: '#8B5CF6', description: 'Need rest' },
];

interface MoodSelectorProps {
  selectedMood: string | null;
  onMoodSelect: (mood: string) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onMoodSelect }) => {
  const { colors } = useTheme();
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);
  const scaleAnimations = useRef(MOODS.map(() => new Animated.Value(1))).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleMoodPress = async (mood: string, index: number) => {
    // Haptic feedback
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Scale animation
    Animated.sequence([
      Animated.timing(scaleAnimations[index], {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimations[index], {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimations[index], {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onMoodSelect(mood);
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: Spacing.xxl,
    },
    title: {
      fontSize: FontSizes.xl,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      marginBottom: Spacing.lg,
    },
    scrollContainer: {
      paddingHorizontal: Spacing.sm,
    },
    moodGrid: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: Spacing.sm,
    },
    moodButton: {
      width: Math.min((width - Spacing.lg * 2 - Spacing.sm * 2 - Spacing.md * 4) / 5, 70),
      aspectRatio: 1,
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.xl,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    },
    moodButtonSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primary + '15',
      shadowColor: colors.primary,
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 8,
    },
    moodButtonPressed: {
      transform: [{ scale: 0.95 }],
    },
    moodEmoji: {
      fontSize: 32,
      marginBottom: Spacing.xs,
    },
    moodLabel: {
      fontSize: FontSizes.xs,
      color: colors.textSecondary,
      fontWeight: '600',
      textAlign: 'center',
    },
    selectedMoodLabel: {
      color: colors.primary,
      fontWeight: '700',
    },
    description: {
      fontSize: FontSizes.sm,
      color: colors.textTertiary,
      textAlign: 'center',
      marginTop: Spacing.sm,
      fontStyle: 'italic',
    },
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.title}>How are you feeling today?</Text>
      
      <View style={styles.moodGrid}>
        {MOODS.map((mood, index) => (
          <Animated.View
            key={mood.emoji}
            style={[
              styles.moodButton,
              selectedMood === mood.emoji && styles.moodButtonSelected,
              pressedIndex === index && styles.moodButtonPressed,
              {
                transform: [{ scale: scaleAnimations[index] }],
              },
            ]}
          >
            <TouchableOpacity
              style={StyleSheet.absoluteFillObject}
              onPress={() => handleMoodPress(mood.emoji, index)}
              onPressIn={() => setPressedIndex(index)}
              onPressOut={() => setPressedIndex(null)}
              activeOpacity={0.8}
            >
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  selectedMood === mood.emoji && styles.selectedMoodLabel,
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {selectedMood && (
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.description}>
            {MOODS.find(m => m.emoji === selectedMood)?.description}
          </Text>
        </Animated.View>
      )}
    </Animated.View>
  );
};

