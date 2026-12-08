import { Tabs } from 'expo-router';
import { LayoutDashboard, Building2, CalendarDays, Star, User } from 'lucide-react-native';
import { t } from '@stay/i18n';
import { useTabBarOptions } from '../../../components/useTabBarOptions';

export default function OwnerTabsLayout() {
  const tabBarOptions = useTabBarOptions();
  return (
    <Tabs
      id={undefined}
      // Atrás vuelve a la pestaña anterior (p. ej. al perfil desde "Mis propiedades"),
      // no siempre al dashboard.
      backBehavior="history"
      screenOptions={tabBarOptions}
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
