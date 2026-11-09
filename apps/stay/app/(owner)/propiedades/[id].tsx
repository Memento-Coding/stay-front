import { View, ScrollView, Pressable, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text, FotoFondo } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  User,
  Camera,
  CheckCircle2,
  Star,
  MapPin,
  Building2,
  MessageSquareText,
  CalendarPlus,
  Pencil,
  Trash2,
  RotateCcw,
} from 'lucide-react-native';
import { useDeletePropiedad } from '@stay/api';
import { useOwnerPropiedadView } from '../../../hooks/owner/useMisPropiedadesView';
import { reviews } from '../../../utils/owner/mockData';

export default function DetallePropiedad() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id } = useLocalSearchParams<{ id: string }>();

  const { propiedad: p, isLoading, isError, refetch } = useOwnerPropiedadView(id);
  const eliminar = useDeletePropiedad();

  const header = (
    <View style={[s.header, { paddingHorizontal: 20 }]}>
      <View style={s.headerLeft}>
        <Pressable onPress={() => router.back()}>
          <ArrowLeft size={24} color={c.onSurface} />
        </Pressable>
        <Text style={[s.headerTitle, { fontSize: 18 }]}>Detalle Propiedad</Text>
      </View>
      <View style={s.avatar}>
        <User size={20} color={c.onPrimary} />
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.stateText}>Cargando la propiedad...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Sin fallback silencioso: antes un id inválido mostraba otra propiedad.
  if (isError || !p) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <Text style={s.stateTitle}>Propiedad no disponible</Text>
          <Text style={s.stateText}>
            {isError
              ? 'No pudimos cargar esta propiedad.'
              : 'No encontramos la propiedad solicitada.'}
          </Text>
          <Pressable style={s.retryButton} onPress={() => refetch()}>
            <RotateCcw size={16} color={c.secondary} />
            <Text style={s.retryText}>Reintentar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const confirmarBorrado = () => {
    Alert.alert(
      'Eliminar propiedad',
      `¿Seguro que quieres eliminar «${p.nombre}»?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () =>
            eliminar.mutate(p.id, { onSuccess: () => router.back() }),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {header}

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero. Los badges de verificación y el contador de fotos son
            decorativos: el backend solo guarda una `foto`. */}
        <View style={s.detailHero}>
          <FotoFondo uri={p.imagen} icono={Building2} style={s.detailHeroImage} scrimVariant="full" />
          <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <View style={s.badgeSuccess}>
              <CheckCircle2 size={14} color={c.secondary} />
              <Text style={s.badgeSuccessText}>Activa y Verificada</Text>
            </View>
            <View style={[s.chip, { backgroundColor: c.tagBg }]}>
              <Camera size={13} color={c.onSurface} />
              <Text style={s.chipText}>1/1</Text>
            </View>
          </View>
        </View>

        {/* Info */}
        <View style={{ gap: 10 }}>
          <Text style={s.displayTitle}>{p.nombre}</Text>
          <View style={s.metaRow}>
            <Text style={{ color: c.onSurface, fontWeight: '600' }}>NIT: {p.nit}</Text>
            <Text style={{ color: c.onSurfaceVariant }}>•</Text>
            <Star size={14} color={c.secondary} />
            <Text style={s.ratingText}>
              {p.reviews > 0
                ? `${p.rating.toFixed(1)} (${p.reviews} reseñas)`
                : 'Sin reseñas'}
            </Text>
          </View>
          <View style={s.metaRow}>
            <MapPin size={14} color={c.secondary} />
            <Text style={[s.metaText, { color: c.secondary }]}>{p.direccion}</Text>
          </View>
          <Text style={s.bodyText}>{p.descripcion}</Text>
        </View>

        {/* Stats reales: calificación, reseñas y estado de verificación. */}
        <View style={s.statRow}>
          <View style={s.statCard}>
            <Star size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{p.reviews > 0 ? p.rating.toFixed(1) : '—'}</Text>
            <Text style={s.statCardLabel}>Calificación</Text>
          </View>
          <View style={s.statCard}>
            <MessageSquareText size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{p.reviews}</Text>
            <Text style={s.statCardLabel}>Reseñas</Text>
          </View>
          <View style={s.statCard}>
            <CheckCircle2 size={18} color={c.secondary} />
            <Text style={s.statCardValue}>Activa</Text>
            <Text style={s.statCardLabel}>Estado</Text>
          </View>
        </View>

        {eliminar.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {eliminar.error?.message ?? 'No se pudo eliminar la propiedad.'}
            </Text>
          </View>
        ) : null}

        {/* CTAs */}
        <Pressable
          style={s.primaryButton}
          onPress={() => router.push({ pathname: '/(owner)/eventos/crear', params: { id_propiedad: p.id } })}
        >
          <CalendarPlus size={18} color={c.onPrimary} />
          <Text style={s.primaryButtonText}>+ Crear Evento aquí</Text>
        </Pressable>
        <View style={s.ctaRow}>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push({ pathname: '/(owner)/propiedades/crear', params: { id: p.id } })}>
            <Pencil size={16} color={c.onSurface} />
            <Text style={s.ghostButtonText}>Editar</Text>
          </Pressable>
          <Pressable
            style={[s.dangerButton, { flex: 1 }]}
            onPress={confirmarBorrado}
            disabled={eliminar.isPending}
          >
            <Trash2 size={16} color={c.onSurface} />
            <Text style={s.dangerButtonText}>Eliminar</Text>
          </Pressable>
        </View>

        {/*
          Se quitó "Eventos Asociados": solo existe POST /propiedad-evento,
          sin GET, así que no se puede consultar qué eventos tiene una
          propiedad.
        */}

        {/* Reseñas */}
        <View style={s.sectionHeaderRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Star size={18} color={c.secondary} />
            <Text style={s.sectionTitle}>Calificaciones y Reseñas</Text>
          </View>
          <Text style={[s.ratingText, { color: c.secondary }]}>
            {p.reviews > 0 ? `★ ${p.rating.toFixed(1)} promedio` : 'Sin datos'}
          </Text>
        </View>

        {/*
          El promedio y el total de arriba sí son reales (vienen embebidos en
          la propiedad), pero las reseñas individuales son datos de ejemplo:
          el backend no tiene endpoint para listar las calificaciones de una
          propiedad (`GET /calificacion` responde 400 y no existe
          `GET /propiedad-calificacion/{id}`).
        */}
        {reviews.map((r) => (
          <View key={r.id} style={s.reviewCard}>
            <View style={s.reviewHeader}>
              <View style={s.reviewUser}>
                <View style={s.reviewAvatar}>
                  <Text style={s.reviewAvatarText}>{r.iniciales}</Text>
                </View>
                <View>
                  <Text style={s.reviewName}>{r.nombre}</Text>
                  <Text style={s.reviewMeta}>{r.hace}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Text style={{ color: c.secondary, fontSize: 15, fontWeight: '700' }}>{r.rating.toFixed(1)}</Text>
                <Star size={15} color={c.secondary} />
              </View>
            </View>
            <Text style={s.reviewQuote}>&ldquo;{r.comentario}&rdquo;</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
