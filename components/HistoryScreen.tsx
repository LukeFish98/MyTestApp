import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    FlatList,
    Modal,
    RefreshControl,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';
import { MoodEntry } from '../utils/Storage';
import { GradientBackground } from './GradientBackground';

interface HistoryItemProps {
  entry: MoodEntry;
  onDelete: (id: string) => void;
  onEdit: (entry: MoodEntry) => void;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ entry, onDelete, onEdit }) => {
  const { colors } = useTheme();
  const [showActions, setShowActions] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
      });
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const handleDelete = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this mood entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete(entry.id),
        },
      ]
    );
  };

  const handleEdit = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onEdit(entry);
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.xl,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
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
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.md,
    },
    dateContainer: {
      flex: 1,
    },
    dateText: {
      fontSize: FontSizes.lg,
      color: colors.text,
      fontWeight: '700',
    },
    timeText: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      marginTop: Spacing.xs,
    },
    moodContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: Spacing.sm,
    },
    moodEmoji: {
      fontSize: FontSizes.xxxl,
      marginRight: Spacing.md,
    },
    noteContainer: {
      flex: 1,
    },
    noteText: {
      fontSize: FontSizes.md,
      color: colors.text,
      lineHeight: 22,
    },
    actionsContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginTop: Spacing.sm,
      gap: Spacing.sm,
    },
    actionButton: {
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      borderRadius: BorderRadius.md,
      minWidth: 80,
      alignItems: 'center',
    },
    editButton: {
      backgroundColor: colors.primary + '20',
      borderWidth: 1,
      borderColor: colors.primary,
    },
    deleteButton: {
      backgroundColor: colors.error + '20',
      borderWidth: 1,
      borderColor: colors.error,
    },
    actionButtonText: {
      fontSize: FontSizes.sm,
      fontWeight: '600',
    },
    editButtonText: {
      color: colors.primary,
    },
    deleteButtonText: {
      color: colors.error,
    },
    menuButton: {
      padding: Spacing.sm,
      borderRadius: BorderRadius.sm,
      backgroundColor: colors.background,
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
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>{formatDate(entry.date)}</Text>
          <Text style={styles.timeText}>{formatTime(entry.timestamp)}</Text>
        </View>
        <TouchableOpacity
          onPress={() => setShowActions(!showActions)}
          style={styles.menuButton}
          activeOpacity={0.7}
        >
          <Text style={{ color: colors.textSecondary, fontSize: FontSizes.lg }}>⋯</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.moodContainer}>
        <Text style={styles.moodEmoji}>{entry.mood}</Text>
        <View style={styles.noteContainer}>
          {entry.note && <Text style={styles.noteText}>{entry.note}</Text>}
        </View>
      </View>

      {showActions && (
        <Animated.View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={handleEdit}
            activeOpacity={0.8}
          >
            <Text style={[styles.actionButtonText, styles.editButtonText]}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={handleDelete}
            activeOpacity={0.8}
          >
            <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </Animated.View>
  );
};

export const HistoryScreen: React.FC = () => {
  const { colors } = useTheme();
  const { entries, streakData, removeMoodEntry, refreshEntries, loading } = useMoodJournal();
  const [refreshing, setRefreshing] = useState(false);
  const [editingEntry, setEditingEntry] = useState<MoodEntry | null>(null);
  const [editNote, setEditNote] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshEntries();
    setRefreshing(false);
  };

  const handleDelete = async (id: string) => {
    try {
      await removeMoodEntry(id);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete entry. Please try again.');
      console.error('Error deleting entry:', error);
    }
  };

  const handleEdit = (entry: MoodEntry) => {
    setEditingEntry(entry);
    setEditNote(entry.note || '');
  };

  const handleSaveEdit = async () => {
    if (!editingEntry) return;
    
    try {
      // Update the entry with new note
      const updatedEntry = { ...editingEntry, note: editNote.trim() || undefined };
      // Note: In a real app, you'd have an update function in your context
      // For now, we'll just close the modal
      setEditingEntry(null);
      setEditNote('');
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      Alert.alert('Error', 'Failed to update entry. Please try again.');
      console.error('Error updating entry:', error);
    }
  };

  const renderEmptyState = () => (
    <Animated.View style={[styles.emptyContainer, { opacity: fadeAnim }]}>
      <Text style={styles.emptyEmoji}>📝</Text>
      <Text style={styles.emptyTitle}>No entries yet</Text>
      <Text style={styles.emptySubtitle}>
        Start tracking your mood by adding your first entry on the Home screen!
      </Text>
    </Animated.View>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      paddingHorizontal: Spacing.lg,
      paddingTop: Spacing.lg,
    },
    header: {
      backgroundColor: colors.surface,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    headerTitle: {
      fontSize: FontSizes.xxl,
      color: colors.text,
      fontWeight: '700',
      marginBottom: Spacing.sm,
    },
    streakContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    streakText: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      marginLeft: Spacing.xs,
    },
    longestStreakText: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      marginLeft: Spacing.lg,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: Spacing.xl,
    },
    emptyEmoji: {
      fontSize: 64,
      marginBottom: Spacing.lg,
    },
    emptyTitle: {
      fontSize: FontSizes.xl,
      color: colors.text,
      fontWeight: '600',
      marginBottom: Spacing.sm,
      textAlign: 'center',
    },
    emptySubtitle: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 22,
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
    modalInput: {
      backgroundColor: colors.background,
      borderRadius: BorderRadius.lg,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      fontSize: FontSizes.md,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      minHeight: 120,
      textAlignVertical: 'top',
      marginBottom: Spacing.lg,
    },
    modalButtons: {
      flexDirection: 'row',
      gap: Spacing.md,
    },
    modalButton: {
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
    modalButtonText: {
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
    <GradientBackground style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mood History</Text>
        <View style={styles.streakContainer}>
          <Text style={styles.streakText}>🔥</Text>
          <Text style={styles.streakText}>
            Current streak: {streakData.currentStreak} days
          </Text>
          <Text style={styles.longestStreakText}>
            Best: {streakData.longestStreak} days
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        {entries.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HistoryItem 
                entry={item} 
                onDelete={handleDelete} 
                onEdit={handleEdit}
              />
            )}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                tintColor={colors.primary}
              />
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: Spacing.xl }}
          />
        )}
      </View>

      {/* Edit Modal */}
      <Modal
        visible={!!editingEntry}
        transparent
        animationType="fade"
        onRequestClose={() => setEditingEntry(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Entry</Text>
            <TextInput
              style={styles.modalInput}
              value={editNote}
              onChangeText={setEditNote}
              placeholder="Add a thought or reflection…"
              placeholderTextColor={colors.textTertiary}
              multiline
              maxLength={200}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setEditingEntry(null)}
                activeOpacity={0.8}
              >
                <Text style={[styles.modalButtonText, styles.cancelButtonText]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveEdit}
                activeOpacity={0.8}
              >
                <Text style={[styles.modalButtonText, styles.saveButtonText]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </GradientBackground>
  );
};
