import { Tabs } from 'expo-router';
import { Home, Compass, Luggage, User } from 'lucide-react-native';
import { t } from '@stay/i18n';
import { useTabBarOptions } from '../../components/useTabBarOptions';

export default function TabsLayout() {
  const tabBarOptions = useTabBarOptions();
  return (
    <Tabs
      id={undefined}
      screenOptions={tabBarOptions}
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
