import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GradientBackground } from '../../components/GradientBackground';
import { MonthlyCalendar } from '../../components/MonthlyCalendar';
import { ThemeToggle } from '../../components/ThemeToggle';
import { useTheme } from '../../contexts/ThemeContext';

export default function CalendarTab() {
  const { colors } = useTheme();

  return (
    <GradientBackground style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <MonthlyCalendar />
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

