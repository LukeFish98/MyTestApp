import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { MoodInsights } from '../../components/MoodInsights';
import { ThemeToggle } from '../../components/ThemeToggle';

export default function InsightsTab() {
  return (
    <GradientBackground style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <MoodInsights />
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
