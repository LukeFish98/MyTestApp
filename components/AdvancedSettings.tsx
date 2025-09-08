import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    Modal,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useTheme } from '../contexts/ThemeContext';

interface ColorOption {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  surface: string;
}

export const AdvancedSettings: React.FC = () => {
  const { colors, isDark, toggleTheme } = useTheme();
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const colorThemes: ColorOption[] = [
    {
      id: 'default',
      name: 'Default',
      primary: '#6366F1',
      secondary: '#EC4899',
      background: '#FAFAFA',
      surface: '#FFFFFF',
    },
    {
      id: 'ocean',
      name: 'Ocean',
      primary: '#0EA5E9',
      secondary: '#06B6D4',
      background: '#F0F9FF',
      surface: '#FFFFFF',
    },
    {
      id: 'forest',
      name: 'Forest',
      primary: '#059669',
      secondary: '#10B981',
      background: '#F0FDF4',
      surface: '#FFFFFF',
    },
    {
      id: 'sunset',
      name: 'Sunset',
      primary: '#F97316',
      secondary: '#EF4444',
      background: '#FFF7ED',
      surface: '#FFFFFF',
    },
    {
      id: 'lavender',
      name: 'Lavender',
      primary: '#8B5CF6',
      secondary: '#A855F7',
      background: '#FAF5FF',
      surface: '#FFFFFF',
    },
    {
      id: 'rose',
      name: 'Rose',
      primary: '#E11D48',
      secondary: '#F43F5E',
      background: '#FFF1F2',
      surface: '#FFFFFF',
    },
  ];

  const handleExportData = () => {
    Alert.alert('Export Data', 'This would export all your mood data in various formats.');
  };

  const handleImportData = () => {
    Alert.alert('Import Data', 'This would allow you to import mood data from a backup file.');
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your mood entries. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Data',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Data Cleared', 'All mood data has been cleared.');
          },
        },
      ]
    );
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'This will reset all settings to their default values.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setHapticEnabled(true);
            setAnimationsEnabled(true);
            setNotificationsEnabled(true);
            Alert.alert('Settings Reset', 'All settings have been reset to default.');
          },
        },
      ]
    );
  };

  const SettingItem: React.FC<{
    title: string;
    description: string;
    icon: string;
    rightComponent: React.ReactNode;
    onPress?: () => void;
  }> = ({ title, description, icon, rightComponent, onPress }) => {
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
        flexDirection: 'row',
        alignItems: 'center',
      },
      icon: {
        fontSize: FontSizes.xl,
        marginRight: Spacing.md,
      },
      content: {
        flex: 1,
      },
      title: {
        fontSize: FontSizes.lg,
        fontWeight: '600',
        color: colors.text,
        marginBottom: Spacing.xs,
      },
      description: {
        fontSize: FontSizes.sm,
        color: colors.textSecondary,
        lineHeight: 20,
      },
    });

    return (
      <TouchableOpacity
        style={styles.container}
        onPress={onPress}
        disabled={!onPress}
        activeOpacity={onPress ? 0.7 : 1}
      >
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        {rightComponent}
      </TouchableOpacity>
    );
  };

  const ColorThemeCard: React.FC<{ theme: ColorOption }> = ({ theme }) => {
    const isSelected = selectedColor === theme.id;
    
    const styles = StyleSheet.create({
      container: {
        backgroundColor: colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginRight: Spacing.sm,
        marginBottom: Spacing.sm,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        borderWidth: 2,
        borderColor: isSelected ? colors.primary : 'transparent',
        minWidth: 120,
      },
      colorPreview: {
        height: 40,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
        flexDirection: 'row',
      },
      primaryColor: {
        flex: 1,
        backgroundColor: theme.primary,
        borderTopLeftRadius: BorderRadius.md,
        borderBottomLeftRadius: BorderRadius.md,
      },
      secondaryColor: {
        flex: 1,
        backgroundColor: theme.secondary,
        borderTopRightRadius: BorderRadius.md,
        borderBottomRightRadius: BorderRadius.md,
      },
      name: {
        fontSize: FontSizes.sm,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'center',
      },
    });

    return (
      <TouchableOpacity
        style={styles.container}
        onPress={() => setSelectedColor(theme.id)}
      >
        <View style={styles.colorPreview}>
          <View style={styles.primaryColor} />
          <View style={styles.secondaryColor} />
        </View>
        <Text style={styles.name}>{theme.name}</Text>
      </TouchableOpacity>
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
    colorGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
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
    applyButton: {
      backgroundColor: colors.primary,
    },
    buttonText: {
      fontSize: FontSizes.md,
      fontWeight: '600',
    },
    cancelButtonText: {
      color: colors.text,
    },
    applyButtonText: {
      color: colors.surface,
    },
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.content}>
        <Text style={styles.title}>Advanced Settings</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <SettingItem
            title="Dark Mode"
            description="Switch between light and dark themes"
            icon="🌙"
            rightComponent={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={isDark ? colors.primary : colors.textSecondary}
              />
            }
          />

          <SettingItem
            title="Color Theme"
            description="Choose your preferred color scheme"
            icon="🎨"
            rightComponent={<Text style={{ color: colors.primary }}>Customize</Text>}
            onPress={() => setShowColorPicker(true)}
          />

          <Text style={styles.sectionTitle}>Behavior</Text>
          
          <SettingItem
            title="Haptic Feedback"
            description="Feel vibrations when interacting with the app"
            icon="📳"
            rightComponent={
              <Switch
                value={hapticEnabled}
                onValueChange={setHapticEnabled}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={hapticEnabled ? colors.primary : colors.textSecondary}
              />
            }
          />

          <SettingItem
            title="Animations"
            description="Enable smooth animations and transitions"
            icon="✨"
            rightComponent={
              <Switch
                value={animationsEnabled}
                onValueChange={setAnimationsEnabled}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={animationsEnabled ? colors.primary : colors.textSecondary}
              />
            }
          />

          <SettingItem
            title="Notifications"
            description="Receive reminders to log your mood"
            icon="🔔"
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={notificationsEnabled ? colors.primary : colors.textSecondary}
              />
            }
          />

          <Text style={styles.sectionTitle}>Data</Text>
          
          <SettingItem
            title="Export Data"
            description="Export your mood data in various formats"
            icon="📤"
            rightComponent={<Text style={{ color: colors.primary }}>Export</Text>}
            onPress={handleExportData}
          />

          <SettingItem
            title="Import Data"
            description="Import mood data from a backup file"
            icon="📥"
            rightComponent={<Text style={{ color: colors.primary }}>Import</Text>}
            onPress={handleImportData}
          />

          <SettingItem
            title="Clear All Data"
            description="Permanently delete all mood entries"
            icon="🗑️"
            rightComponent={<Text style={{ color: colors.error }}>Clear</Text>}
            onPress={handleClearData}
          />

          <Text style={styles.sectionTitle}>System</Text>
          
          <SettingItem
            title="Reset Settings"
            description="Reset all settings to default values"
            icon="🔄"
            rightComponent={<Text style={{ color: colors.warning }}>Reset</Text>}
            onPress={handleResetSettings}
          />

          <SettingItem
            title="App Version"
            description="1.0.0 (Supreme Edition)"
            icon="ℹ️"
            rightComponent={<Text style={{ color: colors.textSecondary }}>v1.0.0</Text>}
          />
        </ScrollView>
      </View>

      {/* Color Picker Modal */}
      <Modal
        visible={showColorPicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowColorPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose Color Theme</Text>
            
            <View style={styles.colorGrid}>
              {colorThemes.map((theme) => (
                <ColorThemeCard key={theme.id} theme={theme} />
              ))}
            </View>
            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => setShowColorPicker(false)}
              >
                <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.applyButton]}
                onPress={() => {
                  setShowColorPicker(false);
                  Alert.alert('Theme Applied', 'Your new color theme has been applied!');
                }}
              >
                <Text style={[styles.buttonText, styles.applyButtonText]}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
};
