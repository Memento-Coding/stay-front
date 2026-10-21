import { useState } from 'react';
import { View, ScrollView, Image, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  User,
  PartyPopper,
  Calendar,
  Clock,
  Building2,
  Check,
  X,
  Users,
  AlignLeft,
  Home,
  Coffee,
  DoorOpen,
} from 'lucide-react-native';

const SEDES = [
  { id: 'terraza', nombre: 'Terraza Sky Lounge', dir: 'Cra 7 #72-41 • Chapinero Alto', icon: Building2 },
  { id: 'salon', nombre: 'Salón Principal - Villa Serenade', dir: 'Calle 93 #14-20 • Parque de la 93', icon: Home },
  { id: 'auditorio', nombre: 'Auditorio Central', dir: 'Calle 100 #8A-55 • Distrito Financiero', icon: DoorOpen },
  { id: 'macondo', nombre: 'Café Cultural Macondo', dir: 'Cra 4 #26B-18 • La Macarena', icon: Coffee },
];

export default function CrearEvento() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [nombre, setNombre] = useState('Gala Sunset & Cócteles de Autor');
  const [inicio] = useState('24 Oct 2024, 18:00');
  const [fin] = useState('24 Oct 2024, 23:30');
  const [aforo, setAforo] = useState('150');
  const [descripcion, setDescripcion] = useState(
    'Una velada celestial que fusiona mixología molecular de autor con música ambient en vivo. Disfrute del atardecer con vista panorámica a la cordillera y acceso exclusivo a las suites privadas.',
  );
  const [seleccionadas, setSeleccionadas] = useState<string[]>(['terraza', 'salon']);

  const toggle = (id: string) =>
    setSeleccionadas((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const seleccionadasInfo = SEDES.filter((x) => seleccionadas.includes(x.id));

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <View style={[s.header, { paddingHorizontal: 20 }]}>
        <View style={s.headerLeft}>
          <Pressable onPress={() => router.back()}>
            <ArrowLeft size={24} color={c.onSurface} />
          </Pressable>
          <Text style={[s.headerTitle, { fontSize: 18 }]}>Detalle Evento</Text>
        </View>
        <View style={s.avatar}>
          <User size={20} color={c.onPrimary} />
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[s.heroBanner, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
          <View style={{ gap: 4 }}>
            <Text style={s.eyebrow}>Gestión de experiencias</Text>
            <Text style={[s.displayTitle, { fontSize: 22 }]}>Detalles de la Celebración</Text>
          </View>
          <View style={s.metricIconBox}>
            <PartyPopper size={20} color={c.secondary} />
          </View>
        </View>

        {/* Nombre */}
        <View>
          <Text style={s.inputLabel}>Nombre del evento</Text>
          <View style={s.input}>
            <Calendar size={18} color={c.secondary} />
            <TextInput style={s.inputText} value={nombre} onChangeText={setNombre} placeholderTextColor={c.onSurfaceVariant} />
          </View>
        </View>

        {/* Fechas */}
        <View>
          <Text style={s.inputLabel}>Fecha y hora de inicio</Text>
          <View style={s.input}>
            <Clock size={18} color={c.secondary} />
            <Text style={s.inputText}>{inicio}</Text>
          </View>
        </View>
        <View>
          <Text style={s.inputLabel}>Fecha y hora de finalización</Text>
          <View style={s.input}>
            <Clock size={18} color={c.secondary} />
            <Text style={s.inputText}>{fin}</Text>
          </View>
        </View>

        {/* Propiedades asociadas */}
        <View style={s.card}>
          <View style={s.sectionHeaderRow}>
            <View style={{ flex: 1 }}>
              <Text style={[s.eyebrow, { color: c.secondary }]}>Propiedades asociadas</Text>
              <Text style={s.metaText}>Puedes vincular una o varias propiedades simultáneamente.</Text>
            </View>
            <Building2 size={20} color={c.secondary} />
          </View>

          {seleccionadasInfo.length > 0 && (
            <View style={s.selectedChipRow}>
              {seleccionadasInfo.map((x) => (
                <Pressable key={x.id} style={s.selectedChip} onPress={() => toggle(x.id)}>
                  <Check size={13} color={c.onSecondaryContainer} />
                  <Text style={s.selectedChipText}>{x.nombre}</Text>
                  <X size={13} color={c.onSecondaryContainer} />
                </Pressable>
              ))}
            </View>
          )}

          {SEDES.map((sede) => {
            const active = seleccionadas.includes(sede.id);
            const Icon = sede.icon;
            return (
              <Pressable key={sede.id} style={s.selectRow} onPress={() => toggle(sede.id)}>
                <View style={[s.checkbox, active && s.checkboxActive]}>
                  {active && <Check size={16} color={c.onPrimary} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: c.onSurface, fontSize: 15, fontWeight: '600' }}>{sede.nombre}</Text>
                  <Text style={s.metaText}>{sede.dir}</Text>
                </View>
                <Icon size={18} color={c.onSurfaceVariant} />
              </Pressable>
            );
          })}
        </View>

        {/* Aforo */}
        <View>
          <View style={s.sectionHeaderRow}>
            <Text style={s.inputLabel}>Aforo máximo estimado</Text>
            <Text style={s.metaText}>Recomendado: 50 - 250</Text>
          </View>
          <View style={s.input}>
            <Users size={18} color={c.secondary} />
            <TextInput
              style={s.inputText}
              value={aforo}
              onChangeText={setAforo}
              keyboardType="number-pad"
              placeholderTextColor={c.onSurfaceVariant}
            />
            <Text style={s.metaText}>asistentes</Text>
          </View>
        </View>

        {/* Previews */}
        <View style={s.ctaRow}>
          <View style={[s.listCard, { flex: 1 }]}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80' }} style={{ width: '100%', height: 90 }} />
            <View style={{ padding: 10 }}>
              <Text style={{ color: c.onSurface, fontSize: 13, fontWeight: '700' }}>Terraza Sky Lounge</Text>
              <Text style={[s.metaText, { color: c.secondary }]}>Capacidad óptima</Text>
            </View>
          </View>
          <View style={[s.listCard, { flex: 1 }]}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80' }} style={{ width: '100%', height: 90 }} />
            <View style={{ padding: 10 }}>
              <Text style={{ color: c.onSurface, fontSize: 13, fontWeight: '700' }}>Salón Villa Serenade</Text>
              <Text style={[s.metaText, { color: c.secondary }]}>Acústica premium</Text>
            </View>
          </View>
        </View>

        {/* Descripción */}
        <View>
          <Text style={s.inputLabel}>Descripción del evento</Text>
          <TextInput style={s.textArea} value={descripcion} onChangeText={setDescripcion} multiline placeholderTextColor={c.onSurfaceVariant} />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={s.footerBar}>
        <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.back()}>
          <Text style={s.ghostButtonText}>Cancelar</Text>
        </Pressable>
        <Pressable style={[s.primaryButton, { flex: 2 }]} onPress={() => router.back()}>
          <PartyPopper size={18} color={c.onPrimary} />
          <Text style={s.primaryButtonText}>Crear Evento</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
