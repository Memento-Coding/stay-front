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
  Camera,
  Pencil,
  CheckCircle2,
  Building2,
  Receipt,
  MapPin,
  Info,
  AlignLeft,
  Waves,
  Wifi,
  ParkingCircle,
  ShieldCheck,
  Check,
  Star,
} from 'lucide-react-native';
import { amenidades } from '../../../utils/owner/mockData';

export default function CrearPropiedad() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [nombre, setNombre] = useState('Villa Serenade Luxury');
  const [nit, setNit] = useState('901.452.883-1');
  const [direccion, setDireccion] = useState('Calle 93 # 14-20, Zona Rosa, Bogotá');
  const [descripcion, setDescripcion] = useState(
    'Santuario contemporáneo de 4 niveles con alberca climatizada, vistas panorámicas de la ciudad y diseño bioclimático. Equipado para estancias de alto estándar y eventos privados.',
  );

  const amenityIcons = [Waves, Wifi, ParkingCircle, ShieldCheck];

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {/* Top bar */}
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
        <View style={s.sectionHeaderRow}>
          <View style={{ gap: 4 }}>
            <Text style={s.eyebrow}>Registro de anfitrión</Text>
            <Text style={[s.displayTitle, { fontSize: 26 }]}>Detalles de la{'\n'}Residencia</Text>
          </View>
          <View style={s.chip}>
            <CheckCircle2 size={14} color={c.secondary} />
            <Text style={s.chipText}>Modo Creación</Text>
          </View>
        </View>

        {/* 1. Portada */}
        <View style={{ gap: 10 }}>
          <View style={s.sectionHeaderRow}>
            <Text style={s.inputLabel}>1. Portada arquitectónica</Text>
            <Text style={s.metaText}>Principal</Text>
          </View>
          <View style={s.listCard}>
            <View>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80' }}
                style={{ width: '100%', height: 190 }}
              />
              <View style={[s.badgeSuccess, { position: 'absolute', top: 12, right: 12 }]}>
                <CheckCircle2 size={13} color={c.secondary} />
                <Text style={s.badgeSuccessText}>Cargada</Text>
              </View>
              <View style={[s.listImageTag, { top: undefined, bottom: 12, backgroundColor: 'rgba(2,15,59,0.75)' }]}>
                <Camera size={14} color={c.onSurface} />
                <Text style={{ color: c.onSurface, fontSize: 13 }}>villa_serenade_hero.jpg</Text>
              </View>
              <Pressable style={[s.chip, { position: 'absolute', bottom: 12, right: 12, backgroundColor: c.surfaceContainerHighest }]}>
                <Pencil size={13} color={c.secondary} />
                <Text style={[s.chipText, { color: c.secondary }]}>Cambiar</Text>
              </Pressable>
            </View>
            <View style={[s.listBody, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
              <Info size={14} color={c.onSurfaceVariant} />
              <Text style={[s.metaText, { flex: 1 }]}>JPG o PNG hasta 10MB (Ratio 16:9 sugerido)</Text>
              <Text style={[s.metaText, { color: c.secondary }]}>Galería (+4)</Text>
            </View>
          </View>
        </View>

        {/* 2. Nombre */}
        <View>
          <Text style={s.inputLabel}>2. Nombre de la propiedad</Text>
          <View style={s.input}>
            <Building2 size={18} color={c.secondary} />
            <TextInput style={s.inputText} value={nombre} onChangeText={setNombre} placeholderTextColor={c.onSurfaceVariant} />
            <Star size={18} color={c.onSurfaceVariant} />
          </View>
        </View>

        {/* 3. NIT */}
        <View>
          <Text style={s.inputLabel}>3. NIT / Identificación fiscal</Text>
          <View style={s.input}>
            <Receipt size={18} color={c.secondary} />
            <TextInput style={s.inputText} value={nit} onChangeText={setNit} placeholderTextColor={c.onSurfaceVariant} />
            <ShieldCheck size={18} color={c.secondary} />
          </View>
          <Text style={[s.metaText, { marginTop: 6 }]}>
            Requerido para la facturación automática de reservas y comisiones legales.
          </Text>
        </View>

        {/* 4. Dirección */}
        <View>
          <View style={s.sectionHeaderRow}>
            <Text style={s.inputLabel}>4. Dirección completa</Text>
            <Text style={[s.link, { fontSize: 12 }]}>Ubicar en el mapa</Text>
          </View>
          <View style={s.input}>
            <MapPin size={18} color={c.secondary} />
            <TextInput style={s.inputText} value={direccion} onChangeText={setDireccion} placeholderTextColor={c.onSurfaceVariant} />
          </View>
          <View style={[s.cardLow, { marginTop: 10, height: 150, justifyContent: 'flex-end' }]}>
            <View style={s.sectionHeaderRow}>
              <Text style={[s.metaText, { color: c.onSurface }]}>Coordenadas fijadas (4.6782° N, 74.0536° W)</Text>
              <View style={s.chip}>
                <Text style={[s.chipText, { color: c.secondary }]}>GPS OK</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 5. Descripción */}
        <View>
          <View style={s.sectionHeaderRow}>
            <Text style={s.inputLabel}>5. Descripción de la propiedad</Text>
            <Text style={s.metaText}>{descripcion.length} / 800</Text>
          </View>
          <TextInput
            style={s.textArea}
            value={descripcion}
            onChangeText={setDescripcion}
            multiline
            placeholderTextColor={c.onSurfaceVariant}
          />
        </View>

        {/* Comodidades */}
        <View style={{ gap: 10 }}>
          <Text style={[s.eyebrow, { color: c.secondary }]}>Comodidades destacadas</Text>
          <View style={s.selectedChipRow}>
            {amenidades.map((a, i) => {
              const Icon = amenityIcons[i] ?? Check;
              const active = i < 2;
              return (
                <View key={a} style={active ? s.selectedChip : s.chip}>
                  <Icon size={13} color={active ? c.onSecondaryContainer : c.onSurfaceVariant} />
                  <Text style={active ? s.selectedChipText : s.chipText}>{a}</Text>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Footer sticky */}
      <View style={s.footerBar}>
        <Pressable style={[s.ghostButton, { flex: 1 }]} onPress={() => router.back()}>
          <Text style={s.ghostButtonText}>Cancelar</Text>
        </Pressable>
        <Pressable style={[s.primaryButton, { flex: 2 }]} onPress={() => router.back()}>
          <Check size={18} color={c.onPrimary} />
          <Text style={s.primaryButtonText}>Guardar Propiedad</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
