import { Colors } from '@/constants/theme';
import { useTheme } from '@/contexts/ThemeContext';

export function useThemeColors() {
  const { isDark } = useTheme();
  return Colors[isDark ? 'dark' : 'light'];
}
