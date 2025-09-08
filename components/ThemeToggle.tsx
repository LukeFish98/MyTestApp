import * as Haptics from 'expo-haptics';
import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useTheme } from '../contexts/ThemeContext';

interface ThemeToggleProps {
  style?: any;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ style }) => {
  const { isDark, colors, toggleTheme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const handleToggle = async () => {
    // Haptic feedback
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Scale animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Rotation animation
    Animated.timing(rotateAnim, {
      toValue: rotateAnim._value + 180,
      duration: 300,
      useNativeDriver: true,
    }).start();

    toggleTheme();
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.full,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    iconContainer: {
      marginRight: Spacing.sm,
    },
    icon: {
      fontSize: FontSizes.lg,
    },
    text: {
      fontSize: FontSizes.md,
      color: colors.text,
      fontWeight: '600',
    },
  });

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <TouchableOpacity style={styles.container} onPress={handleToggle} activeOpacity={0.8}>
        <Animated.View 
          style={[
            styles.iconContainer,
            { transform: [{ rotate: rotateAnim.interpolate({
              inputRange: [0, 180],
              outputRange: ['0deg', '180deg'],
            }) }] }
          ]}
        >
          <Text style={styles.icon}>{isDark ? '☀️' : '🌙'}</Text>
        </Animated.View>
        <Text style={styles.text}>{isDark ? 'Light Mode' : 'Dark Mode'}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
