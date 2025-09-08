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
import { useTheme } from '../contexts/ThemeContext';

interface Prompt {
  id: string;
  title: string;
  question: string;
  category: 'reflection' | 'gratitude' | 'challenge' | 'celebration' | 'growth';
  icon: string;
  color: string;
  suggestions?: string[];
}

interface UserPrompt {
  id: string;
  title: string;
  question: string;
  category: 'custom';
  icon: string;
  color: string;
  suggestions?: string[];
}

export const MoodPrompts: React.FC = () => {
  const { colors } = useTheme();
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [userResponse, setUserResponse] = useState('');
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [userPrompts, setUserPrompts] = useState<UserPrompt[]>([]);
  const [showAddPrompt, setShowAddPrompt] = useState(false);
  const [newPromptTitle, setNewPromptTitle] = useState('');
  const [newPromptQuestion, setNewPromptQuestion] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const defaultPrompts: Prompt[] = [
    {
      id: '1',
      title: 'Daily Reflection',
      question: 'What was the highlight of your day?',
      category: 'reflection',
      icon: '🌅',
      color: colors.primary,
      suggestions: [
        'A meaningful conversation',
        'A small win at work',
        'Time spent with loved ones',
        'A moment of peace',
        'Learning something new',
      ],
    },
    {
      id: '2',
      title: 'Gratitude Practice',
      question: 'What are you grateful for today?',
      category: 'gratitude',
      icon: '🙏',
      color: colors.success,
      suggestions: [
        'Your health',
        'Supportive relationships',
        'A comfortable home',
        'Access to food and water',
        'Opportunities to grow',
      ],
    },
    {
      id: '3',
      title: 'Challenge Check-in',
      question: 'What challenge did you face today and how did you handle it?',
      category: 'challenge',
      icon: '💪',
      color: colors.warning,
      suggestions: [
        'A difficult conversation',
        'A work deadline',
        'A personal setback',
        'A health concern',
        'A relationship issue',
      ],
    },
    {
      id: '4',
      title: 'Celebration Moment',
      question: 'What achievement or progress are you proud of today?',
      category: 'celebration',
      icon: '🎉',
      color: colors.secondary,
      suggestions: [
        'Completing a task',
        'Helping someone',
        'Taking care of yourself',
        'Learning a new skill',
        'Overcoming a fear',
      ],
    },
    {
      id: '5',
      title: 'Growth Reflection',
      question: 'What did you learn about yourself today?',
      category: 'growth',
      icon: '🌱',
      color: colors.moodHappy,
      suggestions: [
        'A new strength',
        'An area for improvement',
        'A pattern you noticed',
        'A value that matters to you',
        'A boundary you need to set',
      ],
    },
  ];

  const handlePromptSelect = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
    setUserResponse('');
    setShowPromptModal(true);
  };

  const handleSaveResponse = () => {
    if (userResponse.trim()) {
      // In a real app, you'd save this to storage
      console.log('Saved response:', userResponse);
      setShowPromptModal(false);
      setUserResponse('');
      setSelectedPrompt(null);
    }
  };

  const handleAddPrompt = () => {
    if (newPromptTitle.trim() && newPromptQuestion.trim()) {
      const newPrompt: UserPrompt = {
        id: Date.now().toString(),
        title: newPromptTitle,
        question: newPromptQuestion,
        category: 'custom',
        icon: '✨',
        color: colors.primary,
      };
      setUserPrompts(prev => [newPrompt, ...prev]);
      setNewPromptTitle('');
      setNewPromptQuestion('');
      setShowAddPrompt(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const categoryColors: { [key: string]: string } = {
      reflection: colors.primary,
      gratitude: colors.success,
      challenge: colors.warning,
      celebration: colors.secondary,
      growth: colors.moodHappy,
      custom: colors.primary,
    };
    return categoryColors[category] || colors.primary;
  };

  const PromptCard: React.FC<{ prompt: Prompt | UserPrompt }> = ({ prompt }) => {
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
        borderLeftColor: getCategoryColor(prompt.category),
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
      question: {
        fontSize: FontSizes.md,
        color: colors.textSecondary,
        lineHeight: 22,
        marginBottom: Spacing.md,
      },
      category: {
        fontSize: FontSizes.sm,
        color: getCategoryColor(prompt.category),
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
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
        <TouchableOpacity onPress={() => handlePromptSelect(prompt as Prompt)}>
          <View style={styles.header}>
            <Text style={styles.icon}>{prompt.icon}</Text>
            <Text style={styles.title}>{prompt.title}</Text>
          </View>
          <Text style={styles.question}>{prompt.question}</Text>
          <Text style={styles.category}>{prompt.category}</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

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
      marginBottom: Spacing.lg,
    },
    description: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      lineHeight: 22,
      marginBottom: Spacing.xl,
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: BorderRadius.full,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      alignSelf: 'center',
      marginBottom: Spacing.lg,
    },
    addButtonText: {
      color: colors.surface,
      fontWeight: '600',
      fontSize: FontSizes.md,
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
    promptQuestion: {
      fontSize: FontSizes.lg,
      color: colors.text,
      textAlign: 'center',
      marginBottom: Spacing.lg,
      lineHeight: 24,
    },
    suggestionsContainer: {
      marginBottom: Spacing.lg,
    },
    suggestionsTitle: {
      fontSize: FontSizes.md,
      fontWeight: '600',
      color: colors.textSecondary,
      marginBottom: Spacing.sm,
    },
    suggestionChip: {
      backgroundColor: colors.background,
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      marginRight: Spacing.xs,
      marginBottom: Spacing.xs,
    },
    suggestionText: {
      fontSize: FontSizes.sm,
      color: colors.text,
    },
    responseInput: {
      backgroundColor: colors.background,
      borderRadius: BorderRadius.lg,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      fontSize: FontSizes.md,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 120,
      textAlignVertical: 'top',
      marginBottom: Spacing.lg,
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
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.content}>
        <Text style={styles.title}>Mood Prompts</Text>
        <Text style={styles.description}>
          Use these prompts to reflect deeper on your emotions and experiences. 
          They can help you gain insights and build emotional awareness.
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddPrompt(true)}
        >
          <Text style={styles.addButtonText}>+ Add Custom Prompt</Text>
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false}>
          {defaultPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
          {userPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </ScrollView>
      </View>

      {/* Prompt Modal */}
      <Modal
        visible={showPromptModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPromptModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedPrompt?.title}</Text>
            <Text style={styles.promptQuestion}>{selectedPrompt?.question}</Text>
            
            {selectedPrompt?.suggestions && (
              <View style={styles.suggestionsContainer}>
                <Text style={styles.suggestionsTitle}>Suggestions:</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {selectedPrompt.suggestions.map((suggestion, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.suggestionChip}
                      onPress={() => setUserResponse(prev => prev + suggestion + ' ')}
                    >
                      <Text style={styles.suggestionText}>{suggestion}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
            
            <TextInput
              style={styles.responseInput}
              value={userResponse}
              onChangeText={setUserResponse}
              placeholder="Write your response here..."
              placeholderTextColor={colors.textTertiary}
              multiline
            />
            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowPromptModal(false)}
              >
                <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSaveResponse}
              >
                <Text style={[styles.buttonText, styles.saveButtonText]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Add Prompt Modal */}
      <Modal
        visible={showAddPrompt}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAddPrompt(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Custom Prompt</Text>
            
            <TextInput
              style={styles.responseInput}
              value={newPromptTitle}
              onChangeText={setNewPromptTitle}
              placeholder="Prompt title..."
              placeholderTextColor={colors.textTertiary}
            />
            
            <TextInput
              style={styles.responseInput}
              value={newPromptQuestion}
              onChangeText={setNewPromptQuestion}
              placeholder="Prompt question..."
              placeholderTextColor={colors.textTertiary}
            />
            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowAddPrompt(false)}
              >
                <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleAddPrompt}
              >
                <Text style={[styles.buttonText, styles.saveButtonText]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
};
