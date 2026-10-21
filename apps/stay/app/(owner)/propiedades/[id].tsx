import { View, ScrollView, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  User,
  MoreVertical,
  Camera,
  CheckCircle2,
  Star,
  MapPin,
  Users,
  Waves,
  Volume2,
  CalendarPlus,
  Pencil,
  Trash2,
  Calendar,
  Clock,
  ChevronRight,
} from 'lucide-react-native';
import { getPropiedad, reviews, proximosEventos } from '../../../utils/owner/mockData';

export default function DetallePropiedad() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = getPropiedad(id);

  const eventosAsociados = [
    { mes: 'OCT', dia: '24', nombre: 'Noche de Jazz & Degustación', horario: '19:00 - 23:00', estado: 'Confirmado' },
    { mes: 'NOV', dia: '02', nombre: 'Workshop Fotografía Urbana', horario: '10:00 - 15:00', estado: 'Confirmado' },
    { mes: 'NOV', dia: '15', nombre: 'Lanzamiento de Marca Terra', horario: '18:00 - 22:00', estado: 'En Planificación' },
  ];

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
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

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={s.detailHero}>
          <Image source={{ uri: p.imagen }} style={s.detailHeroImage} />
          <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <View style={s.badgeSuccess}>
              <CheckCircle2 size={14} color={c.secondary} />
              <Text style={s.badgeSuccessText}>Activa y Verificada</Text>
            </View>
            <View style={[s.chip, { backgroundColor: 'rgba(2,15,59,0.7)' }]}>
              <Camera size={13} color={c.onSurface} />
              <Text style={s.chipText}>1/18</Text>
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
            <Text style={s.ratingText}>{p.rating} ({p.reviews} reseñas)</Text>
          </View>
          <View style={s.metaRow}>
            <MapPin size={14} color={c.secondary} />
            <Text style={[s.metaText, { color: c.secondary }]}>{p.direccion}, Bogotá</Text>
          </View>
          <Text style={s.bodyText}>
            Espectacular residencia con jardines privados, piscina climatizada, salón audiovisual y capacidad para
            cócteles de hasta 120 personas.
          </Text>
        </View>

        {/* Stats */}
        <View style={s.statRow}>
          <View style={s.statCard}>
            <Users size={18} color={c.secondary} />
            <Text style={s.statCardLabel}>Capacidad</Text>
            <Text style={s.statCardValue}>{p.capacidad}</Text>
          </View>
          <View style={s.statCard}>
            <Waves size={18} color={c.secondary} />
            <Text style={s.statCardLabel}>Piscina</Text>
            <Text style={s.statCardValue}>Climatizada</Text>
          </View>
          <View style={s.statCard}>
            <Volume2 size={18} color={c.secondary} />
            <Text style={s.statCardLabel}>Acústica</Text>
            <Text style={s.statCardValue}>Pro Audio</Text>
          </View>
        </View>

        {/* CTAs */}
        <Pressable style={s.primaryButton} onPress={() => router.push('/(owner)/eventos/crear')}>
          <CalendarPlus size={18} color={c.onPrimary} />
          <Text style={s.primaryButtonText}>+ Crear Evento aquí</Text>
        </Pressable>
        <View style={s.ctaRow}>
          <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.push('/(owner)/propiedades/crear')}>
            <Pencil size={16} color={c.onSurface} />
            <Text style={s.ghostButtonText}>Editar</Text>
          </Pressable>
          <Pressable style={[s.dangerButton, { flex: 1 }]}>
            <Trash2 size={16} color={c.onSurface} />
            <Text style={s.dangerButtonText}>Eliminar</Text>
          </Pressable>
        </View>

        {/* Eventos asociados */}
        <View style={s.sectionHeaderRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Calendar size={18} color={c.secondary} />
            <Text style={s.sectionTitle}>Eventos Asociados</Text>
          </View>
          <View style={s.badgeSuccess}>
            <Text style={s.badgeSuccessText}>3 activos</Text>
          </View>
        </View>

        {eventosAsociados.map((e) => (
          <Pressable key={e.nombre} style={[s.card, { flexDirection: 'row', alignItems: 'center', gap: 14 }]}>
            <View style={s.dateBox}>
              <Text style={s.dateMonth}>{e.mes}</Text>
              <Text style={s.dateDay}>{e.dia}</Text>
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: c.onSurface, fontSize: 15, fontWeight: '700' }}>{e.nombre}</Text>
              <View style={s.metaRow}>
                <Clock size={13} color={c.onSurfaceVariant} />
                <Text style={s.metaText}>{e.horario}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: e.estado === 'Confirmado' ? c.secondary : c.warning,
                  }}
                />
                <Text style={[s.metaText, { color: e.estado === 'Confirmado' ? c.secondary : c.warning }]}>
                  {e.estado}
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={c.onSurfaceVariant} />
          </Pressable>
        ))}

        {/* Reseñas */}
        <View style={s.sectionHeaderRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Star size={18} color={c.secondary} />
            <Text style={s.sectionTitle}>Calificaciones y Reseñas</Text>
          </View>
          <Text style={[s.ratingText, { color: c.secondary }]}>★ {p.rating} promedio</Text>
        </View>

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
