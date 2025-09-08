import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { MoodCharts } from '../../components/MoodCharts';
import { StatisticsScreen } from '../../components/StatisticsScreen';
import { ThemeToggle } from '../../components/ThemeToggle';

export default function StatsTab() {
  return (
    <GradientBackground style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <StatisticsScreen />
      <MoodCharts />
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

