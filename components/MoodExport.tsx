import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';

interface ExportOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  onPress: () => void;
}

export const MoodExport: React.FC = () => {
  const { colors } = useTheme();
  const { entries, streakData } = useMoodJournal();
  const [isExporting, setIsExporting] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const exportToJSON = async () => {
    try {
      setIsExporting(true);
      
      const exportData = {
        exportDate: new Date().toISOString(),
        version: '1.0',
        totalEntries: entries.length,
        streakData,
        entries: entries.map(entry => ({
          ...entry,
          timestamp: new Date(entry.timestamp).toISOString(),
        })),
      };

      const fileName = `mood-journal-export-${new Date().toISOString().split('T')[0]}.json`;
      const fileUri = FileSystem.documentDirectory + fileName;
      
      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(exportData, null, 2));
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/json',
          dialogTitle: 'Export Mood Journal Data',
        });
      } else {
        Alert.alert('Export Complete', 'File saved to device storage');
      }
    } catch (error) {
      Alert.alert('Export Failed', 'Unable to export data. Please try again.');
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const exportToCSV = async () => {
    try {
      setIsExporting(true);
      
      const csvHeader = 'Date,Time,Mood,Note\n';
      const csvRows = entries.map(entry => {
        const date = new Date(entry.timestamp);
        const dateStr = date.toISOString().split('T')[0];
        const timeStr = date.toTimeString().split(' ')[0];
        const note = entry.note ? `"${entry.note.replace(/"/g, '""')}"` : '';
        return `${dateStr},${timeStr},${entry.mood},${note}`;
      }).join('\n');
      
      const csvContent = csvHeader + csvRows;
      const fileName = `mood-journal-export-${new Date().toISOString().split('T')[0]}.csv`;
      const fileUri = FileSystem.documentDirectory + fileName;
      
      await FileSystem.writeAsStringAsync(fileUri, csvContent);
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'text/csv',
          dialogTitle: 'Export Mood Journal Data',
        });
      } else {
        Alert.alert('Export Complete', 'File saved to device storage');
      }
    } catch (error) {
      Alert.alert('Export Failed', 'Unable to export data. Please try again.');
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const shareSummary = async () => {
    try {
      const moodCounts: { [key: string]: number } = {};
      entries.forEach(entry => {
        moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
      });

      const mostCommonMood = Object.entries(moodCounts).reduce((a, b) => 
        moodCounts[a[0]] > moodCounts[b[0]] ? a : b
      );

      const summary = `📊 My Mood Journal Summary 📊

 Total Entries: ${entries.length}
 Current Streak: ${streakData.currentStreak} days
🏆 Best Streak: ${streakData.longestStreak} days
⭐ Most Common Mood: ${mostCommonMood[0]} (${mostCommonMood[1]} times)

Track your emotions with the Mood Journal app! 📱✨`;

      await Share.share({
        message: summary,
        title: 'My Mood Journal Summary',
      });
    } catch (error) {
      Alert.alert('Share Failed', 'Unable to share summary. Please try again.');
      console.error('Share error:', error);
    }
  };

  const createBackup = async () => {
    try {
      setIsExporting(true);
      
      const backupData = {
        exportDate: new Date().toISOString(),
        version: '1.0',
        totalEntries: entries.length,
        streakData,
        entries: entries.map(entry => ({
          ...entry,
          timestamp: new Date(entry.timestamp).toISOString(),
        })),
      };

      const fileName = `mood-journal-backup-${new Date().toISOString().split('T')[0]}.json`;
      const fileUri = FileSystem.documentDirectory + fileName;
      
      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(backupData, null, 2));
      
      Alert.alert(
        'Backup Created',
        `Backup saved as ${fileName}\n\nLocation: ${fileUri}`,
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert('Backup Failed', 'Unable to create backup. Please try again.');
      console.error('Backup error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const exportOptions: ExportOption[] = [
    {
      id: 'json',
      title: 'Export to JSON',
      description: 'Export all data in JSON format for technical analysis',
      icon: '📄',
      color: colors.primary,
      onPress: exportToJSON,
    },
    {
      id: 'csv',
      title: 'Export to CSV',
      description: 'Export data in CSV format for spreadsheet analysis',
      icon: '📊',
      color: colors.secondary,
      onPress: exportToCSV,
    },
    {
      id: 'share',
      title: 'Share Summary',
      description: 'Share a summary of your mood tracking journey',
      icon: '📱',
      color: colors.success,
      onPress: shareSummary,
    },
    {
      id: 'backup',
      title: 'Create Backup',
      description: 'Create a local backup of all your data',
      icon: '💾',
      color: colors.warning,
      onPress: createBackup,
    },
  ];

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
    optionCard: {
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
      borderLeftColor: colors.primary,
    },
    optionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    optionIcon: {
      fontSize: FontSizes.xl,
      marginRight: Spacing.sm,
    },
    optionTitle: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      flex: 1,
    },
    optionDescription: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      lineHeight: 22,
    },
    statsContainer: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.xl,
      padding: Spacing.lg,
      marginBottom: Spacing.xl,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    statsTitle: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      marginBottom: Spacing.md,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: Spacing.sm,
    },
    statsLabel: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
    },
    statsValue: {
      fontSize: FontSizes.md,
      fontWeight: '600',
      color: colors.text,
    },
    loadingText: {
      fontSize: FontSizes.md,
      color: colors.primary,
      textAlign: 'center',
      marginTop: Spacing.md,
    },
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.content}>
        <Text style={styles.title}>Export & Backup</Text>
        <Text style={styles.description}>
          Export your mood data in various formats or create backups to keep your data safe.
        </Text>

        <View style={styles.statsContainer}>
          <Text style={styles.statsTitle}>Your Data Summary</Text>
          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>Total Entries</Text>
            <Text style={styles.statsValue}>{entries.length}</Text>
          </View>
          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>Current Streak</Text>
            <Text style={styles.statsValue}>{streakData.currentStreak} days</Text>
          </View>
          <View style={styles.statsRow}>
            <Text style={styles.statsLabel}>Best Streak</Text>
            <Text style={styles.statsValue}>{streakData.longestStreak} days</Text>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {exportOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionCard,
                { borderLeftColor: option.color },
              ]}
              onPress={option.onPress}
              disabled={isExporting}
            >
              <View style={styles.optionHeader}>
                <Text style={styles.optionIcon}>{option.icon}</Text>
                <Text style={styles.optionTitle}>{option.title}</Text>
              </View>
              <Text style={styles.optionDescription}>{option.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {isExporting && (
          <Text style={styles.loadingText}>Exporting data...</Text>
        )}
      </View>
    </Animated.View>
  );
};
