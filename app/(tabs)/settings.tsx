import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useTheme } from '@/contexts/ThemeContext';
import { useThemeColors } from '@/hooks/use-theme-colors';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const { isDark, setColorScheme } = useTheme();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  const handleDarkModeToggle = (value: boolean) => {
    setColorScheme(value ? 'dark' : 'light');
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all your habits and progress. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Data',
          style: 'destructive',
          onPress: () => {
            // This would need to be implemented with the habit context
            Alert.alert('Feature Coming Soon', 'Data clearing will be available in a future update.');
          },
        },
      ]
    );
  };

  const handleExportData = () => {
    Alert.alert(
      'Export Data',
      'Data export feature will be available in a future update.',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <ThemedView style={[styles.header, { paddingTop: insets.top + 12, borderBottomColor: colors.border }]}>
        <ThemedText style={styles.title}>Settings</ThemedText>
      </ThemedView>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Appearance</ThemedText>
        
        <ThemedView style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <IconSymbol name="moon.fill" size={24} color="#6366f1" />
            <View style={styles.settingText}>
              <ThemedText style={styles.settingLabel}>Dark Mode</ThemedText>
              <ThemedText style={styles.settingDescription}>
                Switch between light and dark themes
              </ThemedText>
            </View>
          </View>
          <Switch
            value={isDark}
            onValueChange={handleDarkModeToggle}
            trackColor={{ false: '#767577', true: '#6366f1' }}
            thumbColor={isDark ? '#f4f3f4' : '#f4f3f4'}
          />
        </ThemedView>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Data Management</ThemedText>
        
        <ThemedView style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <IconSymbol name="square.and.arrow.up" size={24} color="#10b981" />
            <View style={styles.settingText}>
              <ThemedText style={styles.settingLabel}>Export Data</ThemedText>
              <ThemedText style={styles.settingDescription}>
                Export your habits and progress
              </ThemedText>
            </View>
          </View>
          <IconSymbol name="chevron.right" size={16} color="#9ca3af" />
        </ThemedView>

        <ThemedView style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <IconSymbol name="trash" size={24} color="#ef4444" />
            <View style={styles.settingText}>
              <ThemedText style={styles.settingLabel}>Clear All Data</ThemedText>
              <ThemedText style={styles.settingDescription}>
                Delete all habits and progress
              </ThemedText>
            </View>
          </View>
          <IconSymbol name="chevron.right" size={16} color="#9ca3af" />
        </ThemedView>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>About</ThemedText>
        
        <ThemedView style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <IconSymbol name="info.circle" size={24} color="#3b82f6" />
            <View style={styles.settingText}>
              <ThemedText style={styles.settingLabel}>App Version</ThemedText>
              <ThemedText style={styles.settingDescription}>
                Version 1.0.0
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        <ThemedView style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <IconSymbol name="heart.fill" size={24} color="#ec4899" />
            <View style={styles.settingText}>
              <ThemedText style={styles.settingLabel}>Made with ❤️</ThemedText>
              <ThemedText style={styles.settingDescription}>
                Built with React Native and Expo
              </ThemedText>
            </View>
          </View>
        </ThemedView>
      </View>

      <View style={styles.footer}>
        <ThemedText style={styles.footerText}>
          Keep building better habits, one day at a time! 🚀
        </ThemedText>
      </View>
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
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    opacity: 0.8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    opacity: 0.7,
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    opacity: 0.6,
    textAlign: 'center',
  },
});
