import React, { useEffect, useRef } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useTheme } from '../contexts/ThemeContext';

interface NoteInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
}

export const NoteInput: React.FC<NoteInputProps> = ({
  value,
  onChangeText,
  placeholder = "Add a thought or reflection…",
  maxLength = 200,
}) => {
  const { colors } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const focusAnim = useRef(new Animated.Value(0)).current;
  const [isFocused, setIsFocused] = React.useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const clearText = () => {
    onChangeText('');
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: Spacing.xxl,
    },
    title: {
      fontSize: FontSizes.lg,
      fontWeight: '600',
      color: colors.text,
      marginBottom: Spacing.md,
    },
    inputContainer: {
      position: 'relative',
    },
    input: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      fontSize: FontSizes.md,
      color: colors.text,
      borderWidth: 2,
      borderColor: isFocused ? colors.primary : colors.border,
      minHeight: 120,
      textAlignVertical: 'top',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isFocused ? 0.15 : 0.05,
      shadowRadius: isFocused ? 8 : 4,
      elevation: isFocused ? 6 : 2,
    },
    clearButton: {
      position: 'absolute',
      top: Spacing.md,
      right: Spacing.md,
      padding: Spacing.xs,
      borderRadius: BorderRadius.sm,
      backgroundColor: colors.background,
    },
    clearButtonText: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      fontWeight: '600',
    },
    characterCount: {
      position: 'absolute',
      bottom: Spacing.sm,
      right: Spacing.md,
      fontSize: FontSizes.xs,
      color: colors.textTertiary,
    },
    characterCountWarning: {
      color: colors.warning,
    },
    characterCountError: {
      color: colors.error,
    },
    placeholder: {
      position: 'absolute',
      top: Spacing.lg,
      left: Spacing.lg,
      fontSize: FontSizes.md,
      color: colors.textTertiary,
      pointerEvents: 'none',
    },
  });

  const getCharacterCountColor = () => {
    const remaining = maxLength - value.length;
    if (remaining < 0) return styles.characterCountError;
    if (remaining < 20) return styles.characterCountWarning;
    return styles.characterCount;
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.title}>Add a note (optional)</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder=""
          multiline
          maxLength={maxLength}
          textAlignVertical="top"
        />
        
        {!value && (
          <Text style={styles.placeholder}>{placeholder}</Text>
        )}
        
        {value.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearText}
            activeOpacity={0.7}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
        
        <Text style={[styles.characterCount, getCharacterCountColor()]}>
          {value.length}/{maxLength}
        </Text>
      </View>
    </Animated.View>
  );
};

