import { useEffectiveScheme } from '@stay/theme';

export function useColorScheme(): 'light' | 'dark' {
  return useEffectiveScheme();
}
