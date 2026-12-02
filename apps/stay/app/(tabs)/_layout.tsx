import { Tabs } from 'expo-router';
import { Home, Compass, Luggage, User } from 'lucide-react-native';
import { useTheme } from '@stay/theme';
import { t } from '@stay/i18n';

export default function TabsLayout() {
  const { palette } = useTheme();
  return (
    <Tabs
      id={undefined}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: palette.colors.background,
          borderTopColor: palette.colors.border,
          borderTopWidth: 0.5,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarActiveTintColor: palette.colors.primary,
        tabBarInactiveTintColor: palette.colors.text.tertiary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: t('tabs.inicio'),
          tabBarButtonTestID: 'tab-inicio',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: t('tabs.explorar'),
          tabBarButtonTestID: 'tab-explorar',
          tabBarIcon: ({ color, size }) => <Compass size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: t('tabs.planea'),
          tabBarButtonTestID: 'tab-viajes',
          tabBarIcon: ({ color, size }) => <Luggage size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('tabs.perfil'),
          tabBarButtonTestID: 'tab-perfil',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
