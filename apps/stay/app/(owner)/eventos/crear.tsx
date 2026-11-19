import { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text } from '@stay/ui';
import type { TextInputInstance } from 'react-native';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { useEvento, useUpdateEvento } from '@stay/api';
import type { UpdateEventoRequest } from '@stay/api';
import {
  ArrowLeft,
  PartyPopper,
  Building2,
  Check,
  X,
  Search,
  RotateCcw,
  Plus,
} from 'lucide-react-native';
import { useMisPropiedadesView } from '../../../hooks/owner/useMisPropiedadesView';
import {
  partirFecha,
  unirFecha,
  validarEvento,
  useCrearEventoConSedes,
} from '../../../hooks/owner/useEventoForm';
import type { EventoFormValues } from '../../../hooks/owner/useEventoForm';
import { normalizarNombre } from '../../../hooks/usePropiedadesView';
import { GaleriaImagenes } from '../../../components/owner/GaleriaImagenes';
import { CampoFechaHora } from '../../../components/owner/CampoFechaHora';
import { CargandoOverlay } from '../../../components/owner/CargandoOverlay';
import { anunciarErrores, decorativo, etiquetaCampo } from '../../../utils/owner/a11y';

// El propietario semilla tiene miles de propiedades: solo se pintan unas pocas
// y el resto se alcanza con el buscador.
const MAX_SEDES_VISIBLES = 20;

// Duración con la que se sugiere la finalización al abrir su selector.
const DURACION_SUGERIDA_H = 2;

const VACIO: EventoFormValues = {
  nombre: '',
  fechaInicio: '',
  horaInicio: '',
  fechaFin: '',
  horaFin: '',
};

function proximaHoraEnPunto(): Date {
  const d = new Date();
  d.setHours(d.getHours() + 1, 0, 0, 0);
  return d;
}

/** Fecha local a partir de los campos del formulario, o `null` si faltan. */
function desdeCampos(fecha: string, hora: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!m) return null;
  const h = /^(\d{2}):(\d{2})$/.exec(hora);
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), h ? Number(h[1]) : 0, h ? Number(h[2]) : 0);
}

export default function FormularioEvento() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id, id_propiedad } = useLocalSearchParams<{ id?: string; id_propiedad?: string }>();
  const editando = Boolean(id);

  const eventoQuery = useEvento(id);
  const misPropiedades = useMisPropiedadesView();
  const crear = useCrearEventoConSedes();
  const actualizar = useUpdateEvento();
  const mutacion = editando ? actualizar : crear;

  const [valores, setValores] = useState<EventoFormValues>(VACIO);
  // Solo visual: el contrato de /evento no tiene campo de imagen.
  const [imagenes, setImagenes] = useState<string[]>([]);
  const [sedes, setSedes] = useState<string[]>(id_propiedad ? [id_propiedad] : []);
  const [busqueda, setBusqueda] = useState('');
  const [intentado, setIntentado] = useState(false);
  const [precargado, setPrecargado] = useState(false);

  const original = useMemo<EventoFormValues | null>(() => {
    const e = eventoQuery.data;
    if (!e) return null;
    const ini = partirFecha(e.fecha_hora_inicio);
    const fin = partirFecha(e.fecha_hora_fin);
    return {
      nombre: e.nombre,
      fechaInicio: ini.fecha,
      horaInicio: ini.hora,
      fechaFin: fin.fecha,
      horaFin: fin.hora,
    };
  }, [eventoQuery.data]);

  useEffect(() => {
    if (editando && original && !precargado) {
      setValores(original);
      setPrecargado(true);
    }
  }, [editando, original, precargado]);

  const set = (campo: keyof EventoFormValues) => (texto: string) =>
    setValores((prev) => ({ ...prev, [campo]: texto }));

  const nombrePorId = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of misPropiedades.items) m.set(p.id, p.nombre);
    return m;
  }, [misPropiedades.items]);

  const sedesVisibles = useMemo(() => {
    const q = normalizarNombre(busqueda);
    const base = q
      ? misPropiedades.items.filter((p) => normalizarNombre(p.nombre).includes(q))
      : misPropiedades.items;
    return base.slice(0, MAX_SEDES_VISIBLES);
  }, [misPropiedades.items, busqueda]);

  const toggle = (idSede: string) =>
    setSedes((prev) => (prev.includes(idSede) ? prev.filter((x) => x !== idSede) : [...prev, idSede]));

  const errores = validarEvento(valores, sedes.length, !editando);
  const hayErrores = Object.keys(errores).length > 0;
  const nombreRef = useRef<TextInputInstance>(null);

  // Hoy en adelante al crear; al editar no se limita para no bloquear eventos
  // que ya empezaron.
  const hoy = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const inicio = desdeCampos(valores.fechaInicio, valores.horaInicio);
  const sugerenciaInicio = inicio ?? proximaHoraEnPunto();
  const sugerenciaFin = new Date(sugerenciaInicio.getTime() + DURACION_SUGERIDA_H * 3600 * 1000);

  const guardar = () => {
    setIntentado(true);
    if (mutacion.isPending) return;
    if (hayErrores) {
      anunciarErrores(Object.values(errores).filter((m): m is string => Boolean(m)));
      if (errores.nombre) nombreRef.current?.focus();
      return;
    }

    const inicio = unirFecha(valores.fechaInicio, valores.horaInicio);
    const fin = unirFecha(valores.fechaFin, valores.horaFin);

    if (editando && id && original) {
      const cambios: UpdateEventoRequest = {};
      if (valores.nombre.trim() !== original.nombre) cambios.nombre = valores.nombre.trim();
      if (inicio !== unirFecha(original.fechaInicio, original.horaInicio)) cambios.fecha_hora_inicio = inicio;
      if (fin !== unirFecha(original.fechaFin, original.horaFin)) cambios.fecha_hora_fin = fin;
      if (Object.keys(cambios).length === 0) return router.back();
      actualizar.mutate({ id, body: cambios }, { onSuccess: () => router.back() });
      return;
    }

    crear.mutate(
      {
        body: { nombre: valores.nombre.trim(), fecha_hora_inicio: inicio, fecha_hora_fin: fin },
        sedes,
      },
      {
        onSuccess: ({ evento, sedesFallidas }) => {
          const irAlDetalle = () =>
            router.replace({ pathname: '/(owner)/eventos/[id]', params: { id: evento.id_evento } });
          if (sedesFallidas.length === 0) return irAlDetalle();
          const nombres = sedesFallidas.map((x) => nombrePorId.get(x) ?? x).join(', ');
          Alert.alert(
            'Evento creado con avisos',
            `No se pudo vincular a: ${nombres}.`,
            [{ text: 'Entendido', onPress: irAlDetalle }],
          );
        },
      },
    );
  };

  const header = (
    <View style={[s.header, { paddingHorizontal: 20 }]}>
      <View style={s.headerLeft}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Volver"
        >
          <ArrowLeft size={24} color={c.onSurface} />
        </Pressable>
        <Text style={[s.headerTitle, { fontSize: 18 }]} accessibilityRole="header">
          {editando ? 'Editar Evento' : 'Nuevo Evento'}
        </Text>
      </View>
    </View>
  );

  const estadoCarga = editando
    ? { cargando: eventoQuery.isLoading, error: eventoQuery.isError || !original, refetch: eventoQuery.refetch }
    : { cargando: misPropiedades.isLoading, error: misPropiedades.isError, refetch: misPropiedades.refetch };

  if (estadoCarga.cargando || estadoCarga.error) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          {estadoCarga.cargando ? (
            <>
              <ActivityIndicator color={c.secondary} />
              <Text style={s.stateText}>
                {editando ? 'Cargando el evento...' : 'Cargando tus propiedades...'}
              </Text>
            </>
          ) : (
            <>
              <Text style={s.stateTitle}>
                {editando ? 'Evento no disponible' : 'No pudimos cargar tus propiedades'}
              </Text>
              <Pressable
                style={s.retryButton}
                onPress={() => estadoCarga.refetch()}
                accessibilityRole="button"
              >
                <RotateCcw size={16} color={c.secondary} />
                <Text style={s.retryText}>Reintentar</Text>
              </Pressable>
            </>
          )}
        </View>
      </SafeAreaView>
    );
  }

  // Sin propiedades no hay a qué vincular el evento, y sin vínculo no tiene dueño.
  if (!editando && misPropiedades.items.length === 0) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          <Building2 size={28} color={c.secondary} />
          <Text style={s.stateTitle}>Primero registra una propiedad</Text>
          <Text style={s.stateText}>
            Cada evento se realiza en una de tus propiedades. Crea una para poder publicar eventos.
          </Text>
          <Pressable
            style={s.primaryButton}
            onPress={() => router.replace('/(owner)/propiedades/crear')}
            accessibilityRole="button"
          >
            <Plus size={18} color={c.onPrimary} />
            <Text style={s.primaryButtonText}>Crear propiedad</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const ver = (campo: keyof typeof errores) => (intentado ? errores[campo] : undefined);
  const deshabilitado = mutacion.isPending || (intentado && hayErrores);

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {header}

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={s.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={[s.heroBanner, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
            <View style={{ gap: 4, flex: 1 }}>
              <Text style={s.eyebrow}>Gestión de experiencias</Text>
              <Text style={s.displayTitle} accessibilityRole="header">
                {editando ? 'Actualiza tu Evento' : 'Detalles de la Celebración'}
              </Text>
            </View>
            <View style={s.metricIconBox} {...decorativo}>
              <PartyPopper size={20} color={c.secondary} />
            </View>
          </View>

          {mutacion.isError ? (
            <View style={s.errorBanner} accessibilityRole="alert" accessibilityLiveRegion="polite">
              <Text style={s.errorBannerText}>
                {mutacion.error?.message ?? 'No se pudo guardar el evento.'}
              </Text>
            </View>
          ) : null}

          {/* Nombre */}
          <View>
            <Text style={s.inputLabel} {...decorativo}>Nombre del evento *</Text>
            <View style={[s.input, ver('nombre') ? s.inputInvalid : null]}>
              <PartyPopper size={18} color={c.secondary} />
              <TextInput
                ref={nombreRef}
                style={s.inputText}
                value={valores.nombre}
                onChangeText={set('nombre')}
                placeholder="Ej. Festival Gastronómico"
                placeholderTextColor={c.onSurfaceVariant}
                returnKeyType="done"
                accessibilityLabel={etiquetaCampo('Nombre del evento', {
                  obligatorio: true,
                  error: ver('nombre'),
                })}
              />
            </View>
            {ver('nombre') ? (
              <Text style={s.fieldError} accessibilityLiveRegion="polite">
                {ver('nombre')}
              </Text>
            ) : null}
          </View>

          <CampoFechaHora
            label="inicio"
            obligatorio
            fecha={valores.fechaInicio}
            hora={valores.horaInicio}
            onFecha={set('fechaInicio')}
            onHora={set('horaInicio')}
            errorFecha={ver('fechaInicio')}
            errorHora={ver('horaInicio')}
            sugerencia={sugerenciaInicio}
            minimo={editando ? undefined : hoy}
          />
          <CampoFechaHora
            label="finalización"
            obligatorio
            fecha={valores.fechaFin}
            hora={valores.horaFin}
            onFecha={set('fechaFin')}
            onHora={set('horaFin')}
            errorFecha={ver('fechaFin')}
            errorHora={ver('horaFin')}
            sugerencia={sugerenciaFin}
            minimo={inicio ? new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate()) : editando ? undefined : hoy}
          />

          <GaleriaImagenes label="Imágenes del evento" imagenes={imagenes} onChange={setImagenes} />

          {/* Sedes. En edición se ocultan: no existe GET ni DELETE de
              /propiedad-evento, así que no se pueden ver ni quitar las
              ya vinculadas. */}
          {!editando ? (
            <View style={s.card}>
              <View style={s.sectionHeaderRow}>
                <View style={{ flex: 1 }} accessible accessibilityRole="header">
                  <Text style={[s.eyebrow, { color: c.secondary }]}>Propiedades asociadas *</Text>
                  <Text style={s.metaText}>
                    Elige dónde se realiza. Puedes vincular varias propiedades.
                  </Text>
                </View>
                <View {...decorativo}>
                  <Building2 size={20} color={c.secondary} />
                </View>
              </View>

              {sedes.length > 0 ? (
                <View style={s.selectedChipRow}>
                  {sedes.map((x) => {
                    const nombre = nombrePorId.get(x) ?? 'Propiedad';
                    return (
                      <Pressable
                        key={x}
                        style={s.selectedChip}
                        onPress={() => toggle(x)}
                        hitSlop={6}
                        accessibilityRole="button"
                        accessibilityLabel={`Quitar ${nombre}`}
                      >
                        <Check size={13} color={c.secondary} />
                        <Text style={s.selectedChipText}>{nombre}</Text>
                        <X size={13} color={c.secondary} />
                      </Pressable>
                    );
                  })}
                </View>
              ) : null}

              {misPropiedades.items.length > MAX_SEDES_VISIBLES ? (
                <View style={s.searchBar}>
                  <Search size={18} color={c.onSurfaceVariant} />
                  <TextInput
                    style={s.searchInput}
                    value={busqueda}
                    onChangeText={setBusqueda}
                    placeholder={`Buscar entre tus ${misPropiedades.items.length} propiedades`}
                    placeholderTextColor={c.onSurfaceVariant}
                    returnKeyType="search"
                    accessibilityLabel={`Buscar entre tus ${misPropiedades.items.length} propiedades`}
                    accessibilityHint={`Se muestran hasta ${MAX_SEDES_VISIBLES} resultados.`}
                  />
                </View>
              ) : null}

              {sedesVisibles.map((sede) => {
                const activa = sedes.includes(sede.id);
                return (
                  <Pressable
                    key={sede.id}
                    style={s.selectRow}
                    onPress={() => toggle(sede.id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: activa }}
                    accessibilityLabel={`${sede.nombre}, ${sede.direccion}`}
                  >
                    <View style={[s.checkbox, activa && s.checkboxActive]}>
                      {activa && <Check size={16} color={c.onPrimary} />}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: c.onSurface, fontSize: 15, fontWeight: '600' }}>{sede.nombre}</Text>
                      <Text style={s.metaText}>{sede.direccion}</Text>
                    </View>
                  </Pressable>
                );
              })}

              {sedesVisibles.length === 0 ? (
                <Text style={s.metaText} accessibilityLiveRegion="polite">
                  Ninguna propiedad coincide con «{busqueda}».
                </Text>
              ) : null}

              {ver('sedes') ? (
                <Text style={s.fieldError} accessibilityLiveRegion="polite">
                  {ver('sedes')}
                </Text>
              ) : null}
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={s.footerBar}>
        <Pressable
          style={[s.ghostButton, { flex: 1 }]}
          onPress={() => router.back()}
          accessibilityRole="button">
          <Text style={s.ghostButtonText}>Cancelar</Text>
        </Pressable>
        <Pressable
          style={[s.primaryButton, { flex: 2 }, deshabilitado ? s.buttonDisabled : null]}
          onPress={guardar}
          disabled={deshabilitado}
          accessibilityRole="button"
          accessibilityState={{ disabled: deshabilitado, busy: mutacion.isPending }}
          accessibilityHint={intentado && hayErrores ? 'Corrige los campos marcados para continuar.' : undefined}
        >
          {mutacion.isPending ? (
            <ActivityIndicator color={c.onPrimary} />
          ) : (
            <PartyPopper size={18} color={c.onPrimary} />
          )}
          <Text style={s.primaryButtonText}>{editando ? 'Guardar cambios' : 'Crear Evento'}</Text>
        </Pressable>
      </View>

      <CargandoOverlay
        visible={mutacion.isPending}
        mensaje={editando ? 'Guardando los cambios…' : 'Creando el evento…'}
      />
    </SafeAreaView>
  );
}
