import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useHabits } from '@/contexts/HabitContext';
import { useThemeColors } from '@/hooks/use-theme-colors';
import React, { useState } from 'react';
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AddHabitModal } from './AddHabitModal';
import { HabitCard } from './HabitCard';

export function HabitTracker() {
  const { state } = useHabits();
  const colors = useThemeColors();
  const [showAddModal, setShowAddModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const insets = useSafeAreaInsets();

  const activeHabits = state.habits.filter(habit => habit.isActive);

  const onRefresh = async () => {
    setRefreshing(true);
    // The context will automatically reload data from AsyncStorage
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderHabit = ({ item }: { item: any }) => (
    <HabitCard habit={item} />
  );

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyState}>
      <IconSymbol name="plus.circle" size={64} color="#ccc" />
      <ThemedText style={styles.emptyTitle}>No Habits Yet</ThemedText>
      <ThemedText style={styles.emptyDescription}>
        Start building better habits by adding your first one!
      </ThemedText>
      <TouchableOpacity
        style={styles.addFirstButton}
        onPress={() => setShowAddModal(true)}
      >
        <ThemedText style={styles.addFirstButtonText}>Add Your First Habit</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  if (state.loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText>Loading habits...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 12, borderBottomColor: colors.border }]}>
        <ThemedText style={styles.title}>My Habits</ThemedText>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <IconSymbol name="plus" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={activeHabits}
        renderItem={renderHabit}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <AddHabitModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 24,
  },
  addFirstButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addFirstButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
