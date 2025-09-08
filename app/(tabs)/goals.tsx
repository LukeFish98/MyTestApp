import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { MoodGoals } from '../../components/MoodGoals';
import { ThemeToggle } from '../../components/ThemeToggle';

export default function GoalsTab() {
  return (
    <GradientBackground style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <MoodGoals />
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
