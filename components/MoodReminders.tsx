import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useTheme } from '../contexts/ThemeContext';

interface Reminder {
  id: string;
  title: string;
  time: string;
  enabled: boolean;
  days: number[];
  message: string;
}

export const MoodReminders: React.FC = () => {
  const { colors } = useTheme();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  // Initialize default reminders
  useEffect(() => {
    const defaultReminders: Reminder[] = [
      {
        id: '1',
        title: 'Morning Check-in',
        time: '09:00',
        enabled: false,
        days: [1, 2, 3, 4, 5], // Monday to Friday
        message: 'Good morning! How are you feeling today? Take a moment to check in with yourself. 🌅',
      },
      {
        id: '2',
        title: 'Evening Reflection',
        time: '20:00',
        enabled: false,
        days: [0, 1, 2, 3, 4, 5, 6], // Every day
        message: 'Time for your evening mood check! How was your day? 🌙',
      },
      {
        id: '3',
        title: 'Midday Check',
        time: '14:00',
        enabled: false,
        days: [1, 2, 3, 4, 5], // Monday to Friday
        message: 'How are you doing? Take a quick moment to log your current mood. ☀️',
      },
    ];
    setReminders(defaultReminders);
  }, []);

  const requestPermissions = async () => {
    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        Alert.alert('Permission Required', 'Please enable notifications to use reminders.');
        return false;
      }
      
      return true;
    } else {
      Alert.alert('Device Required', 'Reminders only work on physical devices.');
      return false;
    }
  };

  const scheduleReminder = async (reminder: Reminder) => {
    try {
      const hasPermission = await requestPermissions();
      if (!hasPermission) return;

      // Cancel existing notifications for this reminder
      await Notifications.cancelScheduledNotificationAsync(reminder.id);

      if (!reminder.enabled) return;

      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const [hours, minutes] = reminder.time.split(':').map(Number);

      // Schedule for each selected day
      for (const day of reminder.days) {
        await Notifications.scheduleNotificationAsync({
          identifier: `${reminder.id}_${day}`,
          content: {
            title: 'Mood Journal Reminder',
            body: reminder.message,
            sound: true,
            data: { reminderId: reminder.id },
          },
          trigger: {
            weekday: day + 1, // Expo uses 1-7 for Sunday-Saturday
            hour: hours,
            minute: minutes,
            repeats: true,
          },
        });
      }
    } catch (error) {
      console.error('Error scheduling reminder:', error);
      Alert.alert('Error', 'Failed to schedule reminder. Please try again.');
    }
  };

  const toggleReminder = async (reminderId: string) => {
    const updatedReminders = reminders.map(reminder => {
      if (reminder.id === reminderId) {
        const updatedReminder = { ...reminder, enabled: !reminder.enabled };
        scheduleReminder(updatedReminder);
        return updatedReminder;
      }
      return reminder;
    });
    setReminders(updatedReminders);
  };

  const updateReminderTime = (reminderId: string, newTime: string) => {
    const updatedReminders = reminders.map(reminder => {
      if (reminder.id === reminderId) {
        const updatedReminder = { ...reminder, time: newTime };
        if (reminder.enabled) {
          scheduleReminder(updatedReminder);
        }
        return updatedReminder;
      }
      return reminder;
    });
    setReminders(updatedReminders);
  };

  const toggleDay = (reminderId: string, day: number) => {
    const updatedReminders = reminders.map(reminder => {
      if (reminder.id === reminderId) {
        const updatedDays = reminder.days.includes(day)
          ? reminder.days.filter(d => d !== day)
          : [...reminder.days, day].sort();
        
        const updatedReminder = { ...reminder, days: updatedDays };
        if (reminder.enabled) {
          scheduleReminder(updatedReminder);
        }
        return updatedReminder;
      }
      return reminder;
    });
    setReminders(updatedReminders);
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
    reminderCard: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.xl,
      padding: Spacing.lg,
      marginBottom: Spacing.md,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    reminderHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: Spacing.md,
    },
    reminderTitle: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      flex: 1,
    },
    timeContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.md,
    },
    timeLabel: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      marginRight: Spacing.sm,
    },
    timeButton: {
      backgroundColor: colors.primary + '20',
      borderRadius: BorderRadius.md,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
    },
    timeText: {
      fontSize: FontSizes.md,
      fontWeight: '600',
      color: colors.primary,
    },
    daysContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: Spacing.md,
    },
    dayButton: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      borderRadius: BorderRadius.sm,
      marginRight: Spacing.xs,
      marginBottom: Spacing.xs,
      borderWidth: 1,
    },
    dayButtonSelected: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    dayButtonUnselected: {
      backgroundColor: 'transparent',
      borderColor: colors.border,
    },
    dayText: {
      fontSize: FontSizes.sm,
      fontWeight: '600',
    },
    dayTextSelected: {
      color: colors.surface,
    },
    dayTextUnselected: {
      color: colors.textSecondary,
    },
    messageText: {
      fontSize: FontSizes.sm,
      color: colors.textTertiary,
      fontStyle: 'italic',
      marginBottom: Spacing.md,
    },
    switchContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    switchLabel: {
      fontSize: FontSizes.md,
      color: colors.text,
      fontWeight: '600',
    },
    infoCard: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.xl,
      padding: Spacing.lg,
      marginBottom: Spacing.lg,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    infoTitle: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      marginBottom: Spacing.sm,
    },
    infoText: {
      fontSize: FontSizes.md,
      color: colors.textSecondary,
      lineHeight: 22,
    },
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.content}>
        <Text style={styles.title}>Mood Reminders</Text>
        <Text style={styles.description}>
          Set up reminders to help you build a consistent mood tracking habit.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Pro Tip</Text>
          <Text style={styles.infoText}>
            Consistent mood tracking helps you identify patterns and improve your emotional well-being. 
            Set reminders for times when you're most likely to remember to log your mood.
          </Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {reminders.map((reminder) => (
            <View key={reminder.id} style={styles.reminderCard}>
              <View style={styles.reminderHeader}>
                <Text style={styles.reminderTitle}>{reminder.title}</Text>
                <Switch
                  value={reminder.enabled}
                  onValueChange={() => toggleReminder(reminder.id)}
                  trackColor={{ false: colors.border, true: colors.primary + '40' }}
                  thumbColor={reminder.enabled ? colors.primary : colors.textSecondary}
                />
              </View>

              <View style={styles.timeContainer}>
                <Text style={styles.timeLabel}>Time:</Text>
                <TouchableOpacity
                  style={styles.timeButton}
                  onPress={() => {
                    // In a real app, you'd show a time picker
                    Alert.alert('Time Picker', 'Time picker would open here');
                  }}
                >
                  <Text style={styles.timeText}>{reminder.time}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.daysContainer}>
                {dayNames.map((dayName, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dayButton,
                      reminder.days.includes(index)
                        ? styles.dayButtonSelected
                        : styles.dayButtonUnselected,
                    ]}
                    onPress={() => toggleDay(reminder.id, index)}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        reminder.days.includes(index)
                          ? styles.dayTextSelected
                          : styles.dayTextUnselected,
                      ]}
                    >
                      {dayName}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.messageText}>"{reminder.message}"</Text>

              <View style={styles.switchContainer}>
                <Text style={styles.switchLabel}>Enabled</Text>
                <Switch
                  value={reminder.enabled}
                  onValueChange={() => toggleReminder(reminder.id)}
                  trackColor={{ false: colors.border, true: colors.primary + '40' }}
                  thumbColor={reminder.enabled ? colors.primary : colors.textSecondary}
                />
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </Animated.View>
  );
};
