import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useHabits } from '@/contexts/HabitContext';
import { useThemeColors } from '@/hooks/use-theme-colors';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function StatsScreen() {
  const { state, getHabitStats } = useHabits();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  
  const activeHabits = state.habits.filter(habit => habit.isActive);
  const totalCompletions = state.entries.filter(entry => entry.completed).length;
  const todayCompletions = state.entries.filter(entry => 
    entry.completed && entry.date === new Date().toISOString().split('T')[0]
  ).length;

  const getTotalStreak = () => {
    return activeHabits.reduce((total, habit) => {
      const stats = getHabitStats(habit.id);
      return total + stats.currentStreak;
    }, 0);
  };

  const getAverageWeeklyProgress = () => {
    if (activeHabits.length === 0) return 0;
    const totalProgress = activeHabits.reduce((total, habit) => {
      const stats = getHabitStats(habit.id);
      return total + stats.weeklyProgress;
    }, 0);
    return totalProgress / activeHabits.length;
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <ThemedView style={[styles.header, { paddingTop: insets.top + 12, borderBottomColor: colors.border }]}>
        <ThemedText style={styles.title}>Statistics</ThemedText>
      </ThemedView>

      <View style={styles.statsGrid}>
        <ThemedView style={styles.statCard}>
          <IconSymbol name="checkmark.circle.fill" size={32} color="#4CAF50" />
          <ThemedText style={styles.statValue}>{totalCompletions}</ThemedText>
          <ThemedText style={styles.statLabel}>Total Completions</ThemedText>
        </ThemedView>

        <ThemedView style={styles.statCard}>
          <IconSymbol name="calendar" size={32} color="#2196F3" />
          <ThemedText style={styles.statValue}>{todayCompletions}</ThemedText>
          <ThemedText style={styles.statLabel}>Today</ThemedText>
        </ThemedView>

        <ThemedView style={styles.statCard}>
          <IconSymbol name="flame.fill" size={32} color="#FF9800" />
          <ThemedText style={styles.statValue}>{getTotalStreak()}</ThemedText>
          <ThemedText style={styles.statLabel}>Total Streak</ThemedText>
        </ThemedView>

        <ThemedView style={styles.statCard}>
          <IconSymbol name="chart.bar.fill" size={32} color="#9C27B0" />
          <ThemedText style={styles.statValue}>
            {Math.round(getAverageWeeklyProgress())}%
          </ThemedText>
          <ThemedText style={styles.statLabel}>Weekly Progress</ThemedText>
        </ThemedView>
      </View>

      <ThemedView style={styles.habitsSection}>
        <ThemedText style={styles.sectionTitle}>Habit Details</ThemedText>
        {activeHabits.map((habit) => {
          const stats = getHabitStats(habit.id);
          return (
            <ThemedView key={habit.id} style={styles.habitStatCard}>
              <View style={styles.habitHeader}>
                <IconSymbol name={habit.icon as any} size={20} color={habit.color} />
                <ThemedText style={styles.habitName}>{habit.name}</ThemedText>
              </View>
              <View style={styles.habitStats}>
                <View style={styles.habitStatItem}>
                  <ThemedText style={styles.habitStatValue}>{stats.currentStreak}</ThemedText>
                  <ThemedText style={styles.habitStatLabel}>Streak</ThemedText>
                </View>
                <View style={styles.habitStatItem}>
                  <ThemedText style={styles.habitStatValue}>{stats.totalCompletions}</ThemedText>
                  <ThemedText style={styles.habitStatLabel}>Total</ThemedText>
                </View>
                <View style={styles.habitStatItem}>
                  <ThemedText style={styles.habitStatValue}>
                    {Math.round(stats.weeklyProgress)}%
                  </ThemedText>
                  <ThemedText style={styles.habitStatLabel}>This Week</ThemedText>
                </View>
              </View>
            </ThemedView>
          );
        })}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  habitsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  habitStatCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  habitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  habitName: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  habitStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  habitStatItem: {
    alignItems: 'center',
  },
  habitStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  habitStatLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
});