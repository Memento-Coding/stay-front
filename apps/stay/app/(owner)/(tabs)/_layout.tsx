import { Tabs } from 'expo-router';
import { LayoutDashboard, Building2, CalendarDays, Star, User } from 'lucide-react-native';
import { useTheme } from '@stay/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { t } from '@stay/i18n';

export default function OwnerTabsLayout() {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  const barHeight = 64 + insets.bottom;
  return (
    <Tabs
      id={undefined}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: palette.ownerColors.surface,
          borderTopColor: palette.ownerColors.ghostBorder,
          borderTopWidth: 0.5,
          height: barHeight,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: palette.ownerColors.primary,
        tabBarInactiveTintColor: palette.ownerColors.onSurfaceVariant,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: t('owner.tabDashboard'),
          tabBarButtonTestID: 'tab-dashboard',
          tabBarIcon: ({ color, size }) => <LayoutDashboard size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="propiedades"
        options={{
          title: t('owner.tabPropiedades'),
          tabBarButtonTestID: 'tab-propiedades',
          tabBarIcon: ({ color, size }) => <Building2 size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="eventos"
        options={{
          title: t('owner.tabEventos'),
          tabBarButtonTestID: 'tab-eventos',
          tabBarIcon: ({ color, size }) => <CalendarDays size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="resenas"
        options={{
          title: t('owner.tabResenas'),
          tabBarButtonTestID: 'tab-resenas',
          tabBarIcon: ({ color, size }) => <Star size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: t('tabs.perfil'),
          tabBarButtonTestID: 'tab-perfil',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
