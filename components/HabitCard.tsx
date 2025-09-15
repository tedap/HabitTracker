import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useHabits } from '@/contexts/HabitContext';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { Habit } from '@/types/habit';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';

interface HabitCardProps {
  habit: Habit;
  onPress?: () => void;
}

export function HabitCard({ habit, onPress }: HabitCardProps) {
  const { toggleHabitEntry, isHabitCompletedToday, getHabitStats, deleteHabit } = useHabits();
  const colors = useThemeColors();
  const isCompleted = isHabitCompletedToday(habit.id);
  const stats = getHabitStats(habit.id);

  const handleToggle = () => {
    const today = new Date().toISOString().split('T')[0];
    toggleHabitEntry(habit.id, today);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Habit',
      `Are you sure you want to delete "${habit.name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteHabit(habit.id)
        },
      ]
    );
  };

  const dynamicStyles = StyleSheet.create({
    card: {
      marginHorizontal: 16,
      marginVertical: 8,
      borderRadius: 12,
      borderLeftWidth: 4,
      backgroundColor: colors.card,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    progressBar: {
      height: 4,
      backgroundColor: colors.surface,
      borderRadius: 2,
      overflow: 'hidden',
    },
  });

  return (
    <ThemedView style={[dynamicStyles.card, { borderLeftColor: habit.color }]}>
      <TouchableOpacity 
        style={styles.content} 
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={styles.header}>
          <View style={styles.habitInfo}>
            <IconSymbol 
              name={habit.icon as any} 
              size={24} 
              color={habit.color} 
            />
            <View style={styles.textContainer}>
              <ThemedText style={[styles.habitName, isCompleted && styles.completedText]}>
                {habit.name}
              </ThemedText>
              {habit.description && (
                <ThemedText style={styles.description}>
                  {habit.description}
                </ThemedText>
              )}
            </View>
          </View>
          
          <View style={styles.rightActions}>
            <TouchableOpacity 
              style={[dynamicStyles.checkbox, isCompleted && styles.checkedBox]}
              onPress={handleToggle}
              activeOpacity={0.7}
            >
              {isCompleted && (
                <IconSymbol name="checkmark" size={16} color="#fff" />
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <IconSymbol name="trash" size={16} color="#ff4444" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>{stats.currentStreak}</ThemedText>
            <ThemedText style={styles.statLabel}>Streak</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>{stats.totalCompletions}</ThemedText>
            <ThemedText style={styles.statLabel}>Total</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>
              {Math.round(stats.weeklyProgress)}%
            </ThemedText>
            <ThemedText style={styles.statLabel}>This Week</ThemedText>
          </View>
        </View>

        <View style={dynamicStyles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: `${Math.min(stats.weeklyProgress, 100)}%`,
                backgroundColor: habit.color 
              }
            ]} 
          />
        </View>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  habitInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textContainer: {
    marginLeft: 12,
    flex: 1,
  },
  habitName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  description: {
    fontSize: 14,
    opacity: 0.7,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkedBox: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  deleteButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
  },
});
