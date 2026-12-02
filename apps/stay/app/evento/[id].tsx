import { View, ScrollView, Pressable, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Button, Skeleton } from '@stay/ui';
import { createPlaceDetailStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Star, Calendar, Clock, Share2 } from 'lucide-react-native';
import { useEvento, parsePromedio } from '@stay/api';
import { useAuthStore } from '@stay/store';
import { ImagenConRespaldo } from '../../components/ImagenConRespaldo';
import { FormularioCalificacion, ListaResenas } from '../../components/Resenas';
import { useResenasEvento } from '../../hooks/useCalificar';
import { formatFechaLarga, formatHorario } from '../../hooks/useEventosView';
import { compartirEnStay } from '../../utils/compartir';
import { t } from '@stay/i18n';

export default function EventoDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const miId = useAuthStore((st) => st.usuario?.id_usuario);
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  const { palette } = useTheme();
  const colors = palette.colors;

  const evento = useEvento(id);
  // Abierto desde un enlace compartido no hay pantalla previa: volver al home.
  const volver = () => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home' as never));
  const resenas = useResenasEvento(id);

  if (evento.isLoading) {
    return (
      <View
        style={placeDetailStyles.container}
        accessible
        accessibilityLabel={t('evento.cargando')}
        accessibilityRole="progressbar"
      >
        <Skeleton height={260} radius={0} />
        <View style={placeDetailStyles.loadingContent}>
          <Skeleton height={14} width="25%" />
          <Skeleton height={26} width="70%" />
          <Skeleton height={14} width="40%" />
          <Skeleton height={90} width="100%" />
        </View>
      </View>
    );
  }

  const e = evento.data;
  if (evento.isError || !e) {
    return (
      <SafeAreaView style={[placeDetailStyles.container, placeDetailStyles.centerState]}>
        <Text style={placeDetailStyles.placeTitle} accessibilityRole="header">
          {t('evento.noDisponible')}
        </Text>
        <Text style={placeDetailStyles.stateMessage}>
          {evento.isError ? t('evento.errCargar') : t('evento.noEncontrado')}
        </Text>
        {evento.isError ? <Button onPress={() => evento.refetch()}>{t('comun.reintentarMayus')}</Button> : null}
        <Button onPress={volver}>{t('comun.volverMayus')}</Button>
      </SafeAreaView>
    );
  }

  const promedio = parsePromedio(e.calificacion_promedio);
  const total = e.total_calificaciones ?? 0;
  const fecha = formatFechaLarga(e.fecha_hora_inicio);
  const horario = formatHorario(e.fecha_hora_inicio, e.fecha_hora_fin);
  const mia = resenas.resenas.find((r) => r.id_cliente === miId);
  const valoracion = total > 0 ? t('comun.valoracion', { prom: promedio.toFixed(1), n: total }) : t('comun.sinResenasTodavia');

  const compartir = () => {
    compartirEnStay({ tipo: 'evento', id: e.id_evento, nombre: e.nombre, detalle: `${fecha} · ${horario}` });
  };

  return (
    <KeyboardAvoidingView style={placeDetailStyles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={placeDetailStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <ImagenConRespaldo
            uri={e.foto}
            id={e.id_evento}
            tipo="evento"
            style={placeDetailStyles.heroImage}
            accessibilityLabel={t('comun.fotoDe', { nombre: e.nombre })}
          />
          <SafeAreaView style={placeDetailStyles.heroOverlay} edges={['top']}>
            <Pressable
              style={placeDetailStyles.heroButton}
              onPress={volver}
              hitSlop={4}
              accessibilityRole="button"
              accessibilityLabel={t('comun.volver')}
            >
              <ChevronLeft size={22} color={colors.text.primary} />
            </Pressable>
            <Pressable
              style={placeDetailStyles.heroButton}
              onPress={compartir}
              hitSlop={4}
              accessibilityRole="button"
              accessibilityLabel={t('comun.compartirNombre', { nombre: e.nombre })}
            >
              <Share2 size={20} color={colors.text.primary} />
            </Pressable>
          </SafeAreaView>
        </View>

        <View style={placeDetailStyles.content}>
          <View style={placeDetailStyles.badgesRow}>
            <View style={placeDetailStyles.badge}>
              <Text style={placeDetailStyles.badgeText}>{t('evento.etiqueta')}</Text>
            </View>
          </View>

          <Text style={placeDetailStyles.placeTitle} accessibilityRole="header">
            {e.nombre}
          </Text>

          <View style={placeDetailStyles.metaRow} accessible accessibilityLabel={valoracion}>
            <Star size={14} color={colors.secondary} fill={colors.secondary} />
            <Text style={placeDetailStyles.ratingText}>{total > 0 ? promedio.toFixed(1) : '—'}</Text>
            <View style={placeDetailStyles.metaDot} />
            <Text style={placeDetailStyles.metaText}>
              {t(total === 1 ? 'comun.resena' : 'comun.resenas', { n: total })}
            </Text>
          </View>

          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              {t('evento.cuando')}
            </Text>
            <View style={placeDetailStyles.infoRow} accessible accessibilityLabel={t('evento.fechaA11y', { fecha })}>
              <View style={placeDetailStyles.infoRowIcon}>
                <Calendar size={18} color={colors.secondary} />
              </View>
              <View style={placeDetailStyles.infoRowContent}>
                <Text style={placeDetailStyles.infoRowLabel}>{t('evento.fecha')}</Text>
                <Text style={placeDetailStyles.infoRowValue}>{fecha}</Text>
              </View>
            </View>
            <View style={placeDetailStyles.infoRow} accessible accessibilityLabel={t('evento.horarioA11y', { desde: horario.split('–')[0]?.trim() ?? horario, hasta: horario.split('–')[1]?.trim() ?? '' })}>
              <View style={placeDetailStyles.infoRowIcon}>
                <Clock size={18} color={colors.secondary} />
              </View>
              <View style={placeDetailStyles.infoRowContent}>
                <Text style={placeDetailStyles.infoRowLabel}>{t('evento.horario')}</Text>
                <Text style={placeDetailStyles.infoRowValue}>{horario}</Text>
              </View>
            </View>
          </View>

          <View style={placeDetailStyles.section}>
            <Text style={placeDetailStyles.sectionTitle} accessibilityRole="header">
              {t('lugar.resenas')}
            </Text>
            {resenas.isLoading ? (
              <ActivityIndicator color={colors.primary} accessibilityLabel={t('comun.cargandoResenas')} />
            ) : resenas.isError ? (
              <Pressable onPress={() => resenas.refetch()} accessibilityRole="button" hitSlop={10}>
                <Text style={placeDetailStyles.descriptionText}>{t('comun.errResenas')}</Text>
              </Pressable>
            ) : (
              <ListaResenas resenas={resenas.resenas} vacio={t('evento.sinResenas')} />
            )}
            {!resenas.isLoading ? (
              <FormularioCalificacion objetivo={{ tipo: 'evento', id: e.id_evento }} existente={mia} />
            ) : null}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
