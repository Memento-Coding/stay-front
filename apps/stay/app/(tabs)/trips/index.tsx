import { View, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Text, Button } from '@stay/ui';
import { createTripsStyles, type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Sparkles,
  Route,
  Clock,
  Footprints,
  MapPin,
  ChevronRight,
} from 'lucide-react-native';
import { resumirItinerario } from '../../../utils/agente/api';
import { useUltimoItinerario } from '../../../utils/agente/hooks';

/**
 * «Planea tu viaje» es la puerta de entrada al planificador.
 *
 * No hay entidad de viajes en el backend ni endpoint donde guardarlos, así
 * que esta pantalla no lista viajes: muestra el último itinerario generado
 * (que vive en la caché de React Query) y lleva al agente.
 *
 * Limitación: la caché es en memoria, así que el plan se pierde al reiniciar
 * la app. Persistirlo requeriría un store propio.
 */
export default function TripsScreen() {
  const router = useRouter();
  const tripsStyles = useThemedStyles(createTripsStyles);
  const { palette } = useTheme();
  const c = palette.colors;
  const { data: ultimo } = useUltimoItinerario();
  const resumen = ultimo ? resumirItinerario(ultimo) : null;

  const styles = useThemedStyles(crearEstilos);

  return (
    <SafeAreaView style={tripsStyles.container}>
      {/* Header */}
      <View style={tripsStyles.header}>
        <View style={tripsStyles.headerLeft}>
          <Text style={tripsStyles.headerTitle}>Planea tu viaje</Text>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={tripsStyles.scrollContent}
      >
        {/* Banner: entrada al planificador */}
        <Pressable onPress={() => router.push('/agente')} style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Sparkles size={22} color={c.primary} />
          </View>
          <View style={styles.bannerBody}>
            <Text style={styles.bannerTitle}>Descubre tu destino con Stay</Text>
            <Text style={styles.bannerSubtitle}>
              Deja que Stay te ayude a descubrir lo mejor de tu destino y a crear
              experiencias increíbles.
            </Text>
          </View>
        </Pressable>
        {ultimo && resumen ? (
          <>
            <View style={tripsStyles.sectionHeader}>
              <Text style={tripsStyles.sectionHeaderText}>TU ÚLTIMO PLAN</Text>
            </View>
            <Pressable style={styles.planCard} onPress={() => router.push('/agente')}>
              <View style={styles.planHeader}>
                <MapPin size={16} color={c.primary} />
                <Text style={styles.planCity}>{ultimo.ciudad}</Text>
                <ChevronRight size={18} color={c.text.tertiary} />
              </View>
              <View style={styles.planStats}>
                <View style={styles.planStat}>
                  <Route size={16} color={c.primary} />
                  <Text style={styles.planStatValue}>{resumen.total}</Text>
                  <Text style={styles.planStatLabel}>paradas</Text>
                </View>
                <View style={styles.planDivider} />
                <View style={styles.planStat}>
                  <Clock size={16} color={c.primary} />
                  <Text style={styles.planStatValue}>{resumen.horaInicio}</Text>
                  <Text style={styles.planStatLabel}>inicio</Text>
                </View>
                <View style={styles.planDivider} />
                <View style={styles.planStat}>
                  <Footprints size={16} color={c.primary} />
                  <Text style={styles.planStatValue}>{resumen.distanciaTotal}</Text>
                  <Text style={styles.planStatLabel}>km a pie</Text>
                </View>
              </View>
              {/* Primeras paradas, como vista previa del plan. */}
              {ultimo.itinerario.slice(0, 3).map((p) => (
                <View key={`${p.orden}-${p.nombre}`} style={styles.paradaRow}>
                  <Text style={styles.paradaHora}>{p.hora}</Text>
                  <Text style={styles.paradaNombre} numberOfLines={1}>
                    {p.nombre}
                  </Text>
                </View>
              ))}
              {ultimo.itinerario.length > 3 ? (
                <Text style={styles.paradaMas}>
                  +{ultimo.itinerario.length - 3} paradas más
                </Text>
              ) : null}
            </Pressable>
          </>
        ) : (
          <View style={styles.emptyBox}>
            <View style={styles.emptyIcon}>
              <Route size={28} color={c.primary} />
            </View>
            <Text style={styles.emptyTitle}>Aún no tienes un plan</Text>
            <Text style={styles.emptyText}>
              Cuéntanos qué te gusta y te armamos un recorrido con los mejores
              lugares cerca de ti.
            </Text>
          </View>
        )}
      </ScrollView>
      {/* FAB - Crear un plan */}
      <View style={tripsStyles.fabContainer}>
        <Button onPress={() => router.push('/agente')} icon={Sparkles} variant="success">
          {ultimo ? 'CREAR UN NUEVO PLAN' : 'CREAR MI PLAN'}
        </Button>
      </View>
    </SafeAreaView>
  );
}

// Estilos locales derivados de la paleta activa (modo claro/oscuro).
const crearEstilos = (p: Palette) => {
  const c = p.colors;
  return StyleSheet.create({
    banner: {
      backgroundColor: c.primary,
      borderRadius: 20,
      padding: 18,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
    },
    bannerIcon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: c.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bannerBody: {
      flex: 1,
    },
    bannerTitle: {
      color: c.text.secondary,
      fontWeight: '800',
      fontSize: 15,
      marginBottom: 2,
    },
    bannerSubtitle: {
      color: c.text.secondary,
      fontSize: 12,
      opacity: 0.85,
    },
    planCard: {
      backgroundColor: c.surfaceTint,
      borderRadius: 18,
      padding: 16,
      gap: 14,
    },
    planHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    planCity: {
      flex: 1,
      color: c.text.primary,
      fontSize: 16,
      fontWeight: '700',
    },
    planStats: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    planStat: { flex: 1, alignItems: 'center', gap: 2 },
    planStatValue: {
      color: c.text.primary,
      fontSize: 17,
      fontWeight: '800',
      fontVariant: ['tabular-nums'],
    },
    planStatLabel: { color: c.text.tertiary, fontSize: 11 },
    planDivider: { width: 1, height: 32, backgroundColor: c.borderTint },
    paradaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    paradaHora: {
      color: c.primary,
      fontSize: 12,
      fontWeight: '700',
      width: 44,
      fontVariant: ['tabular-nums'],
    },
    paradaNombre: {
      flex: 1,
      color: c.text.primary,
      fontSize: 13,
    },
    paradaMas: {
      color: c.text.tertiary,
      fontSize: 12,
      textAlign: 'center',
    },
    emptyBox: {
      alignItems: 'center',
      gap: 12,
      paddingVertical: 48,
      paddingHorizontal: 12,
    },
    emptyIcon: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: c.surfaceTint,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyTitle: {
      color: c.text.primary,
      fontSize: 16,
      fontWeight: '700',
    },
    emptyText: {
      color: c.text.tertiary,
      fontSize: 13,
      textAlign: 'center',
      lineHeight: 19,
    },
  });
};
