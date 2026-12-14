import { useState } from 'react';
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
import { useHistorialItinerarios } from '../../../utils/agente/hooks';
import type { PlanGuardado } from '../../../utils/agente/historial';
import { gustoConEmoji } from '../../../utils/preferencias/gustos';
import { t, formatoFecha } from '@stay/i18n';

// Planes anteriores a la vista antes de «Ver todos».
const ANTERIORES_VISIBLES = 3;

function fechaPlan(h: PlanGuardado): string {
  return h.fecha
    ? formatoFecha({ day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(
        new Date(h.fecha)
      )
    : t('trips.sinFecha');
}

/**
 * «Planea tu viaje» es la puerta de entrada al planificador.
 *
 * Muestra el último plan y, debajo, los anteriores (hasta 20). Se guardan en el
 * teléfono porque no hay endpoint de viajes en el backend.
 */
export default function TripsScreen() {
  const router = useRouter();
  const tripsStyles = useThemedStyles(createTripsStyles);
  const { palette } = useTheme();
  const c = palette.colors;
  const { data: historial = [] } = useHistorialItinerarios();
  const [verTodos, setVerTodos] = useState(false);
  const [reciente, ...anteriores] = historial;
  const ultimo = reciente?.plan;
  const visibles = verTodos ? anteriores : anteriores.slice(0, ANTERIORES_VISIBLES);
  const resumen = ultimo ? resumirItinerario(ultimo) : null;

  const styles = useThemedStyles(crearEstilos);

  const abrir = (h: PlanGuardado) =>
    router.push({ pathname: '/agente', params: { plan: h.id } } as never);

  return (
    <SafeAreaView style={tripsStyles.container}>
      {/* Header */}
      <View style={tripsStyles.header}>
        <View style={tripsStyles.headerLeft}>
          <Text style={tripsStyles.headerTitle}>{t('trips.titulo')}</Text>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[tripsStyles.scrollContent, styles.scrollFinal]}
      >
        {/* Banner: entrada al planificador */}
        <Pressable onPress={() => router.push('/agente')} style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Sparkles size={22} color={c.primary} />
          </View>
          <View style={styles.bannerBody}>
            <Text style={styles.bannerTitle}>{t('trips.bannerTitulo')}</Text>
            <Text style={styles.bannerSubtitle}>{t('trips.bannerSub')}</Text>
          </View>
        </Pressable>
        {reciente && ultimo && resumen ? (
          <>
            <View style={tripsStyles.sectionHeader}>
              <Text style={tripsStyles.sectionHeaderText}>{t('trips.ultimoPlan')}</Text>
            </View>
            <Pressable style={styles.planCard} onPress={() => abrir(reciente)}>
              <View style={styles.planHeader}>
                <MapPin size={16} color={c.primary} />
                <Text style={styles.planCity}>{ultimo.ciudad}</Text>
                <Text style={styles.planFecha}>{fechaPlan(reciente)}</Text>
                <ChevronRight size={18} color={c.text.tertiary} />
              </View>
              <View style={styles.planStats}>
                <View style={styles.planStat}>
                  <Route size={16} color={c.primary} />
                  <Text style={styles.planStatValue}>{resumen.total}</Text>
                  <Text style={styles.planStatLabel}>{t('trips.paradas')}</Text>
                </View>
                <View style={styles.planDivider} />
                <View style={styles.planStat}>
                  <Clock size={16} color={c.primary} />
                  <Text style={styles.planStatValue}>{resumen.horaInicio}</Text>
                  <Text style={styles.planStatLabel}>{t('trips.inicio')}</Text>
                </View>
                <View style={styles.planDivider} />
                <View style={styles.planStat}>
                  <Footprints size={16} color={c.primary} />
                  <Text style={styles.planStatValue}>{resumen.distanciaTotal}</Text>
                  <Text style={styles.planStatLabel}>{t('trips.kmPie')}</Text>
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
                  {t('trips.paradasMas', { n: ultimo.itinerario.length - 3 })}
                </Text>
              ) : null}
            </Pressable>

            {anteriores.length > 0 ? (
              <View style={styles.anteriores}>
                <View style={tripsStyles.sectionHeader}>
                  <Text style={tripsStyles.sectionHeaderText}>{t('trips.anteriores')}</Text>
                </View>
                {visibles.map((h) => (
                  <Pressable
                    key={h.id}
                    style={styles.anterior}
                    onPress={() => abrir(h)}
                    accessibilityRole="button"
                  >
                    <View style={styles.anteriorBody}>
                      <Text style={styles.anteriorFecha}>
                        {fechaPlan(h)} · {h.plan.itinerario.length} {t('trips.paradas')}
                      </Text>
                      <Text style={styles.anteriorGustos} numberOfLines={1}>
                        {h.gustos.length > 0
                          ? h.gustos.map(gustoConEmoji).join(', ')
                          : h.plan.itinerario[0]?.nombre}
                      </Text>
                    </View>
                    <ChevronRight size={18} color={c.text.tertiary} />
                  </Pressable>
                ))}
                {anteriores.length > ANTERIORES_VISIBLES ? (
                  <Pressable
                    style={styles.verTodos}
                    onPress={() => setVerTodos((v) => !v)}
                    accessibilityRole="button"
                  >
                    <Text style={styles.verTodosText}>
                      {verTodos ? t('trips.verMenos') : t('trips.verTodos', { n: anteriores.length })}
                    </Text>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </>
        ) : (
          <View style={styles.emptyBox}>
            <View style={styles.emptyIcon}>
              <Route size={28} color={c.primary} />
            </View>
            <Text style={styles.emptyTitle}>{t('trips.vacioTitulo')}</Text>
            <Text style={styles.emptyText}>{t('trips.vacioTexto')}</Text>
          </View>
        )}
      </ScrollView>
      {/* FAB - Crear un plan */}
      <View style={tripsStyles.fabContainer}>
        <Button onPress={() => router.push('/agente')} icon={Sparkles} variant="success">
          {ultimo ? t('trips.crearNuevo') : t('trips.crear')}
        </Button>
      </View>
    </SafeAreaView>
  );
}

// Estilos locales derivados de la paleta activa (modo claro/oscuro).
const crearEstilos = (p: Palette) => {
  const c = p.colors;
  return StyleSheet.create({
    // Deja ver el último plan por encima del botón flotante.
    scrollFinal: { paddingBottom: 180 },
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
    planFecha: { color: c.text.tertiary, fontSize: 12 },
    anteriores: { marginTop: 24, gap: 10 },
    anterior: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      minHeight: 60,
      backgroundColor: c.surfaceTint,
      borderRadius: 16,
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
    anteriorBody: { flex: 1, gap: 2 },
    anteriorFecha: { color: c.text.primary, fontSize: 14, fontWeight: '700' },
    anteriorGustos: { color: c.text.tertiary, fontSize: 12 },
    verTodos: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
    verTodosText: { color: c.primary, fontSize: 14, fontWeight: '700' },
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
