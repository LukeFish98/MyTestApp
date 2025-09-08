import React from 'react';
import { StyleSheet, View } from 'react-native';
import { HomeScreen } from '../../components/HomeScreen';
import { ThemeToggle } from '../../components/ThemeToggle';

export default function HomeTab() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <HomeScreen />
    </View>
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
