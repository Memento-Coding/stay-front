import { Tabs } from 'expo-router';
import { LayoutDashboard, Building2, CalendarDays, Star } from 'lucide-react-native';
import { ownerColors } from '@stay/styles';

export default function OwnerTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: ownerColors.surface,
          borderTopColor: ownerColors.ghostBorder,
          borderTopWidth: 0.5,
          height: 84,
          paddingBottom: 22,
          paddingTop: 10,
        },
        tabBarActiveTintColor: ownerColors.primary,
        tabBarInactiveTintColor: ownerColors.onSurfaceVariant,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <LayoutDashboard size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="propiedades"
        options={{
          title: 'Propiedades',
          tabBarIcon: ({ color, size }) => <Building2 size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="eventos"
        options={{
          title: 'Eventos',
          tabBarIcon: ({ color, size }) => <CalendarDays size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="resenas"
        options={{
          title: 'Reseñas',
          tabBarIcon: ({ color, size }) => <Star size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
