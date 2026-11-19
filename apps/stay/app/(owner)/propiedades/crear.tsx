import { useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text } from '@stay/ui';
import type { TextInputInstance } from 'react-native';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { useCreatePropiedad, useUpdatePropiedad } from '@stay/api';
import type { Propiedad, UpdatePropiedadRequest } from '@stay/api';
import { useAuthStore } from '@stay/store';
import {
  ArrowLeft,
  Building2,
  Receipt,
  MapPin,
  Check,
  RotateCcw,
} from 'lucide-react-native';
import { useOwnerPropiedadView } from '../../../hooks/owner/useMisPropiedadesView';
import { GaleriaImagenes } from '../../../components/owner/GaleriaImagenes';
import { CargandoOverlay } from '../../../components/owner/CargandoOverlay';
import { anunciarErrores, decorativo, etiquetaCampo } from '../../../utils/owner/a11y';

const MAX_DESCRIPCION = 800;

interface Valores {
  nombre: string;
  nit: string;
  direccion: string;
  descripcion: string;
  foto: string;
}

const VACIO: Valores = { nombre: '', nit: '', direccion: '', descripcion: '', foto: '' };

function desdePropiedad(p: Propiedad): Valores {
  return {
    nombre: p.nombre,
    nit: p.nit ?? '',
    direccion: p.direccion,
    descripcion: p.descripcion ?? '',
    foto: p.foto ?? '',
  };
}

/** Solo los campos que cambiaron: el PUT es parcial. */
function diferencias(original: Valores, actual: Valores): UpdatePropiedadRequest {
  const cambios: UpdatePropiedadRequest = {};
  (Object.keys(actual) as (keyof Valores)[]).forEach((k) => {
    const valor = actual[k].trim();
    if (valor !== original[k].trim()) cambios[k] = valor;
  });
  return cambios;
}

export default function FormularioPropiedad() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editando = Boolean(id);

  const idUsuario = useAuthStore((st) => st.usuario?.id_usuario);
  const { raw: original, isLoading, isError, refetch } = useOwnerPropiedadView(id);
  const crear = useCreatePropiedad();
  const actualizar = useUpdatePropiedad();
  const mutacion = editando ? actualizar : crear;

  const [valores, setValores] = useState<Valores>(VACIO);
  // Solo visual: no forman parte del PUT/POST (ver GaleriaImagenes).
  const [imagenes, setImagenes] = useState<string[]>([]);
  const [intentado, setIntentado] = useState(false);
  const [precargado, setPrecargado] = useState(false);

  // Precarga una sola vez: un refetch de la lista no debe pisar lo que el
  // propietario ya está escribiendo.
  useEffect(() => {
    if (editando && original && !precargado) {
      setValores(desdePropiedad(original));
      setPrecargado(true);
    }
  }, [editando, original, precargado]);

  const set = (campo: keyof Valores) => (texto: string) =>
    setValores((prev) => ({ ...prev, [campo]: texto }));

  const errores = {
    nombre: valores.nombre.trim() ? undefined : 'El nombre es obligatorio.',
    direccion: valores.direccion.trim() ? undefined : 'La dirección es obligatoria.',
  };
  const hayErrores = Boolean(errores.nombre || errores.direccion);

  const nombreRef = useRef<TextInputInstance>(null);
  const direccionRef = useRef<TextInputInstance>(null);
  const nitRef = useRef<TextInputInstance>(null);
  const descripcionRef = useRef<TextInputInstance>(null);
  const sinCambios =
    editando && original
      ? Object.keys(diferencias(desdePropiedad(original), valores)).length === 0
      : false;

  const guardar = () => {
    setIntentado(true);
    if (mutacion.isPending) return;
    if (hayErrores) {
      anunciarErrores([errores.nombre, errores.direccion].filter((m): m is string => Boolean(m)));
      (errores.nombre ? nombreRef : direccionRef).current?.focus();
      return;
    }

    if (editando && id && original) {
      const cambios = diferencias(desdePropiedad(original), valores);
      if (Object.keys(cambios).length === 0) return router.back();
      actualizar.mutate(
        { idPropiedad: id, body: cambios },
        { onSuccess: () => router.back() },
      );
      return;
    }

    if (!idUsuario) return;
    const v = {
      nombre: valores.nombre.trim(),
      direccion: valores.direccion.trim(),
      nit: valores.nit.trim(),
      descripcion: valores.descripcion.trim(),
      foto: valores.foto.trim(),
    };
    crear.mutate(
      {
        nombre: v.nombre,
        direccion: v.direccion,
        id_propietario: idUsuario,
        // Opcionales: se omiten vacíos en vez de mandar "".
        ...(v.nit ? { nit: v.nit } : {}),
        ...(v.descripcion ? { descripcion: v.descripcion } : {}),
        ...(v.foto ? { foto: v.foto } : {}),
      },
      {
        onSuccess: (creada) =>
          router.replace({
            pathname: '/(owner)/propiedades/[id]',
            params: { id: creada.id_propiedad },
          }),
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
          {editando ? 'Editar Propiedad' : 'Nueva Propiedad'}
        </Text>
      </View>
    </View>
  );

  if (editando && (isLoading || isError || !original)) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        {header}
        <View style={s.centerBox}>
          {isLoading ? (
            <>
              <ActivityIndicator color={c.secondary} />
              <Text style={s.stateText}>Cargando la propiedad...</Text>
            </>
          ) : (
            <>
              <Text style={s.stateTitle}>Propiedad no disponible</Text>
              <Text style={s.stateText}>
                {isError
                  ? 'No pudimos cargar esta propiedad.'
                  : 'No encontramos la propiedad que quieres editar.'}
              </Text>
              <Pressable style={s.retryButton} onPress={() => refetch()} accessibilityRole="button">
                <RotateCcw size={16} color={c.secondary} />
                <Text style={s.retryText}>Reintentar</Text>
              </Pressable>
            </>
          )}
        </View>
      </SafeAreaView>
    );
  }

  const mostrar = (campo: keyof typeof errores) => (intentado ? errores[campo] : undefined);
  const deshabilitado = mutacion.isPending || (intentado && hayErrores) || sinCambios;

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
          <View style={{ gap: 4 }}>
            <Text style={s.eyebrow}>Registro de anfitrión</Text>
            <Text style={s.displayTitle} accessibilityRole="header">
              {editando ? 'Actualiza tu Propiedad' : 'Detalles de la Propiedad'}
            </Text>
          </View>

          {mutacion.isError ? (
            <View style={s.errorBanner} accessibilityRole="alert" accessibilityLiveRegion="polite">
              <Text style={s.errorBannerText}>
                {mutacion.error?.message ?? 'No se pudo guardar la propiedad.'}
              </Text>
            </View>
          ) : null}

          {/* Nombre */}
          <View>
            <Text style={s.inputLabel} {...decorativo}>Nombre de la propiedad *</Text>
            <View style={[s.input, mostrar('nombre') ? s.inputInvalid : null]}>
              <Building2 size={18} color={c.secondary} />
              <TextInput
                ref={nombreRef}
                style={s.inputText}
                value={valores.nombre}
                onChangeText={set('nombre')}
                placeholder="Ej. Hotel Vista Verde"
                placeholderTextColor={c.onSurfaceVariant}
                textContentType="organizationName"
                autoComplete="off"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => direccionRef.current?.focus()}
                accessibilityLabel={etiquetaCampo('Nombre de la propiedad', {
                  obligatorio: true,
                  error: mostrar('nombre'),
                })}
              />
            </View>
            {mostrar('nombre') ? (
              <Text style={s.fieldError} accessibilityLiveRegion="polite">
                {mostrar('nombre')}
              </Text>
            ) : null}
          </View>

          {/* Dirección */}
          <View>
            <Text style={s.inputLabel} {...decorativo}>Dirección *</Text>
            <View style={[s.input, mostrar('direccion') ? s.inputInvalid : null]}>
              <MapPin size={18} color={c.secondary} />
              <TextInput
                ref={direccionRef}
                style={s.inputText}
                value={valores.direccion}
                onChangeText={set('direccion')}
                placeholder="Ej. CL 25 26 40, TULUA"
                placeholderTextColor={c.onSurfaceVariant}
                textContentType="fullStreetAddress"
                autoComplete="street-address"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => nitRef.current?.focus()}
                accessibilityLabel={etiquetaCampo('Dirección', {
                  obligatorio: true,
                  error: mostrar('direccion'),
                })}
              />
            </View>
            {mostrar('direccion') ? (
              <Text style={s.fieldError} accessibilityLiveRegion="polite">
                {mostrar('direccion')}
              </Text>
            ) : null}
          </View>

          {/* NIT */}
          <View>
            <Text style={s.inputLabel} {...decorativo}>NIT / Identificación fiscal</Text>
            <View style={s.input}>
              <Receipt size={18} color={c.secondary} />
              <TextInput
                ref={nitRef}
                style={s.inputText}
                value={valores.nit}
                onChangeText={set('nit')}
                placeholder="Ej. 9001234567"
                // `number-pad` en iOS no tiene tecla de retorno; este sí.
                keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'number-pad'}
                placeholderTextColor={c.onSurfaceVariant}
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => descripcionRef.current?.focus()}
                accessibilityLabel="NIT o identificación fiscal, opcional"
              />
            </View>
            <Text style={s.fieldHint} {...decorativo}>Opcional.</Text>
          </View>

          {/* Descripción */}
          <View>
            <View style={s.sectionHeaderRow} {...decorativo}>
              <Text style={s.inputLabel}>Descripción</Text>
              <Text style={s.metaText}>
                {valores.descripcion.length} / {MAX_DESCRIPCION}
              </Text>
            </View>
            <TextInput
              ref={descripcionRef}
              style={s.textArea}
              value={valores.descripcion}
              onChangeText={set('descripcion')}
              maxLength={MAX_DESCRIPCION}
              multiline
              placeholder="Cuéntale a los viajeros qué hace especial a tu propiedad."
              placeholderTextColor={c.onSurfaceVariant}
              accessibilityLabel={`Descripción, opcional, ${valores.descripcion.length} de ${MAX_DESCRIPCION} caracteres`}
            />
          </View>

          <GaleriaImagenes imagenes={imagenes} onChange={setImagenes} />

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
          accessibilityHint={
            sinCambios
              ? 'No hay cambios por guardar.'
              : intentado && hayErrores
                ? 'Corrige los campos marcados para continuar.'
                : undefined
          }
        >
          {mutacion.isPending ? (
            <ActivityIndicator color={c.onPrimary} />
          ) : (
            <Check size={18} color={c.onPrimary} />
          )}
          <Text style={s.primaryButtonText}>
            {editando ? 'Guardar cambios' : 'Crear Propiedad'}
          </Text>
        </Pressable>
      </View>

      <CargandoOverlay
        visible={mutacion.isPending}
        mensaje={editando ? 'Guardando los cambios…' : 'Creando la propiedad…'}
      />
    </SafeAreaView>
  );
}
