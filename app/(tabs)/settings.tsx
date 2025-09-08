import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AdvancedSettings } from '../../components/AdvancedSettings';
import { GradientBackground } from '../../components/GradientBackground';
import { ThemeToggle } from '../../components/ThemeToggle';

export default function SettingsTab() {
  return (
    <GradientBackground style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <AdvancedSettings />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1000,
  },
});
