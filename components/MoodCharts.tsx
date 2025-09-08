import React, { useEffect, useMemo, useRef } from 'react';
import {
    Animated,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { BorderRadius, FontSizes, Spacing } from '../constants/Theme';
import { useMoodJournal } from '../contexts/MoodJournalContext';
import { useTheme } from '../contexts/ThemeContext';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - Spacing.lg * 2;

interface MoodChartProps {
  data: { mood: string; count: number; percentage: number }[];
  title: string;
  type: 'pie' | 'bar' | 'line';
}

const PieChart: React.FC<MoodChartProps> = ({ data, title }) => {
  const { colors } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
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

  const moodColors: { [key: string]: string } = {
    '😃': colors.moodHappy,
    '😐': colors.moodNeutral,
    '😢': colors.moodSad,
    '😡': colors.moodAngry,
    '😴': colors.moodTired,
  };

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
    },
    title: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      marginBottom: Spacing.lg,
    },
    chartContainer: {
      alignItems: 'center',
      marginBottom: Spacing.lg,
    },
    pieChart: {
      width: 200,
      height: 200,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background,
    },
    legend: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: Spacing.sm,
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.sm,
    },
    legendColor: {
      width: 16,
      height: 16,
      borderRadius: 8,
      marginRight: Spacing.sm,
    },
    legendText: {
      fontSize: FontSizes.sm,
      color: colors.text,
      fontWeight: '500',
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
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.chartContainer}>
        <View style={styles.pieChart}>
          <Text style={{ fontSize: FontSizes.xxl, color: colors.textSecondary }}>
            📊
          </Text>
        </View>
      </View>

      <View style={styles.legend}>
        {data.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View
              style={[
                styles.legendColor,
                { backgroundColor: moodColors[item.mood] || colors.primary },
              ]}
            />
            <Text style={styles.legendText}>
              {item.mood} {item.percentage.toFixed(1)}%
            </Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
};

const BarChart: React.FC<MoodChartProps> = ({ data, title }) => {
  const { colors } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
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

  const moodColors: { [key: string]: string } = {
    '😃': colors.moodHappy,
    '😐': colors.moodNeutral,
    '😢': colors.moodSad,
    '😡': colors.moodAngry,
    '😴': colors.moodTired,
  };

  const maxCount = Math.max(...data.map(item => item.count));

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
    },
    title: {
      fontSize: FontSizes.lg,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      marginBottom: Spacing.lg,
    },
    chartContainer: {
      height: 200,
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-around',
      marginBottom: Spacing.lg,
    },
    bar: {
      width: 40,
      borderRadius: BorderRadius.sm,
      marginHorizontal: Spacing.xs,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    barValue: {
      fontSize: FontSizes.xs,
      color: colors.text,
      fontWeight: '600',
      marginBottom: Spacing.xs,
    },
    barLabel: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      marginTop: Spacing.xs,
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
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.chartContainer}>
        {data.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View
              style={[
                styles.bar,
                {
                  height: (item.count / maxCount) * 150 + 20,
                  backgroundColor: moodColors[item.mood] || colors.primary,
                },
              ]}
            >
              <Text style={styles.barValue}>{item.count}</Text>
            </View>
            <Text style={styles.barLabel}>{item.mood}</Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
};

export const MoodCharts: React.FC = () => {
  const { colors } = useTheme();
  const { entries } = useMoodJournal();

  const chartData = useMemo(() => {
    if (entries.length === 0) return [];

    const moodCounts: { [key: string]: number } = {};
    entries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    const total = entries.length;
    return Object.entries(moodCounts)
      .map(([mood, count]) => ({
        mood,
        count,
        percentage: (count / total) * 100,
      }))
      .sort((a, b) => b.count - a.count);
  }, [entries]);

  const weeklyData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    });

    const weeklyCounts: { [key: string]: number } = {};
    last7Days.forEach(date => {
      const dayEntries = entries.filter(entry => entry.date === date);
      dayEntries.forEach(entry => {
        weeklyCounts[entry.mood] = (weeklyCounts[entry.mood] || 0) + 1;
      });
    });

    return Object.entries(weeklyCounts)
      .map(([mood, count]) => ({
        mood,
        count,
        percentage: (count / 7) * 100,
      }))
      .sort((a, b) => b.count - a.count);
  }, [entries]);

  if (entries.length === 0) {
    return null;
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <PieChart
        data={chartData}
        title="Mood Distribution"
        type="pie"
      />
      
      <BarChart
        data={chartData}
        title="Mood Frequency"
        type="bar"
      />
      
      <BarChart
        data={weeklyData}
        title="Last 7 Days"
        type="bar"
      />
    </ScrollView>
  );
};
