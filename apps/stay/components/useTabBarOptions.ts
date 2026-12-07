import type { ComponentProps } from 'react';
import type { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@stay/theme';

/**
 * Estilo común de la barra de pestañas inferior. Lo usan el viajero
 * (app/(tabs)) y el propietario (app/(owner)/(tabs)) para que se vean igual;
 * cada uno solo define sus pestañas e iconos.
 */
type TabsScreenOptions = NonNullable<ComponentProps<typeof Tabs>['screenOptions']>;

export function useTabBarOptions(): TabsScreenOptions {
  const { palette } = useTheme();
  const c = palette.colors;
  const insets = useSafeAreaInsets();

  return {
    headerShown: false,
    tabBarStyle: {
      backgroundColor: c.background,
      borderTopColor: c.border,
      borderTopWidth: 0.5,
      height: 64 + insets.bottom,
      paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
      paddingTop: 10,
    },
    tabBarActiveTintColor: c.primary,
    tabBarInactiveTintColor: c.text.tertiary,
    tabBarLabelStyle: {
      fontSize: 11,
      fontWeight: '500',
    },
    tabBarItemStyle: {
      paddingVertical: 4,
    },
  };
}
