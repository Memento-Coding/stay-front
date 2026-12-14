import { useEffect, useRef, useState } from 'react';
import { View, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Text } from '@stay/ui';
import { createPreferencesStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { ArrowRight, ArrowLeft, User, AlertCircle, RotateCcw } from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { homeRouteForUser } from '../../utils/auth/redirectByRole';
import { usePreferencias, useSavePreferencias } from '../../utils/preferencias/hooks';
import { MAX_PREFERENCIAS } from '../../utils/preferencias/api';
import { MIN_GUSTOS, aGustos } from '../../utils/preferencias/gustos';
import { SelectorGustos } from '../../components/SelectorGustos';
import { t } from '@stay/i18n';

export default function PreferenciasScreen() {
  const router = useRouter();
  const s = useThemedStyles(createPreferencesStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const usuario = useAuthStore((st) => st.usuario);
  const userId = usuario?.id_usuario;

  const goHome = () => router.replace(homeRouteForUser(usuario) as never);

  // Desde el perfil se abre con ?modo=editar: la pantalla deja de ser un paso
  // del onboarding y sirve para cambiar las preferencias ya guardadas.
  const { modo } = useLocalSearchParams<{ modo?: string }>();
  const editando = modo === 'editar';
  const salir = () => (editando && router.canGoBack() ? router.back() : goHome());

  // --- Verificación de preferencias existentes (gating) ---
  const prefsQuery = usePreferencias(userId);
  const yaTienePreferencias = prefsQuery.isSuccess && prefsQuery.data.length > 0;

  // En el onboarding, si el backend confirma que YA tiene preferencias, se
  // salta la pantalla. En modo edición no: es justo lo que se quiere cambiar.
  useEffect(() => {
    if (!editando && yaTienePreferencias) {
      goHome();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editando, yaTienePreferencias]);

  const [seleccion, setSeleccion] = useState<string[]>([]);

  // En modo edición, precarga la selección guardada (una sola vez).
  const precargada = useRef(false);
  useEffect(() => {
    if (!editando || precargada.current || !prefsQuery.data) return;
    precargada.current = true;
    setSeleccion(aGustos(prefsQuery.data));
  }, [editando, prefsQuery.data]);

  const saveMutation = useSavePreferencias(userId);

  const atLimit = seleccion.length >= MAX_PREFERENCIAS;
  const faltan = seleccion.length < MIN_GUSTOS;

  const handleGuardar = () => {
    if (faltan) return;
    saveMutation.mutate(seleccion, { onSuccess: salir });
  };

  // ----------------------------------------------------------------
  // Estado 1: verificando preferencias (evita flash de la pantalla).
  // ----------------------------------------------------------------
  if (prefsQuery.isLoading || (!editando && yaTienePreferencias)) {
    return (
      <SafeAreaView style={s.centerBox}>
        <ActivityIndicator color={c.secondary} />
        <Text style={s.stateText}>{t('onboarding.preparando')}</Text>
      </SafeAreaView>
    );
  }

  // ----------------------------------------------------------------
  // Estado 2: error al verificar preferencias (no asume usuario nuevo).
  // ----------------------------------------------------------------
  if (prefsQuery.isError) {
    return (
      <SafeAreaView style={s.centerBox}>
        <AlertCircle size={40} color={c.dangerSoft} />
        <Text style={s.stateTitle}>{t('prefs.errVerificar')}</Text>
        <Text style={s.stateText}>{t('comun.revisaConexion')}</Text>
        <Pressable style={s.retryButton} onPress={() => prefsQuery.refetch()}>
          <RotateCcw size={16} color={c.secondary} />
          <Text style={s.retryText}>{t('comun.reintentar')}</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // ----------------------------------------------------------------
  // Estado 3: selección de preferencias.
  // ----------------------------------------------------------------
  const progreso = seleccion.length / MAX_PREFERENCIAS;

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top bar (consistente con la pantalla de selección de cuenta) */}
        <View style={s.topBar}>
          <View style={s.brandRow}>
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : goHome())}
              hitSlop={10}
            >
              <ArrowLeft size={22} color={c.onSurface} />
            </Pressable>
            <Text style={s.brand}>Stay</Text>
            <Text style={s.brandMuted}>
              {editando ? t('prefs.misIntereses') : t('onboarding.configInicial')}
            </Text>
          </View>
          <View style={s.avatar}>
            <User size={18} color={c.onPrimary} />
          </View>
        </View>

        {/* Progreso de pasos (paso 2 de 2 del onboarding de usuario) */}
        {editando ? null : (
        <>
        <View style={s.stepRow}>
          <View style={s.stepPill}>
            <View style={s.stepDot} />
            <Text style={s.stepText}>{t('prefs.paso')}</Text>
          </View>
          <Text style={s.stepMeta}>{t('prefs.preferencias')}</Text>
        </View>
        <View style={s.segments}>
          <View style={[s.segment, s.segmentActive]} />
          <View style={[s.segment, s.segmentCurrent]} />
        </View>
        </>
        )}

        {/* Título */}
        <Text style={s.title}>{editando ? t('prefs.edita') : t('prefs.queTeGusta')}</Text>
        <Text style={s.subtitle}>
          {t('prefs.subtitulo')}
        </Text>

        {/* Contador + progreso */}
        <View style={s.counterRow}>
          <View style={s.counterDot} />
          <Text style={s.counterText}>
            {t('prefs.elegidos')}{' '}
            <Text style={s.counterValue}>
              {t('prefs.deMax', { n: seleccion.length, max: MAX_PREFERENCIAS })}
            </Text>
          </Text>
          <View style={s.progressTrack}>
            <View style={[s.progressFill, { width: `${progreso * 100}%` }]} />
          </View>
        </View>

        {atLimit ? (
          <Text style={s.limitNote}>
            {t('prefs.limite', { max: MAX_PREFERENCIAS })}
          </Text>
        ) : faltan ? (
          <Text style={s.limitNote}>{t('prefs.minimo', { min: MIN_GUSTOS })}</Text>
        ) : null}

        {/* Error de guardado (con la selección intacta para reintentar) */}
        {saveMutation.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {saveMutation.error?.message ??
                t('prefs.errGuardar')}
            </Text>
          </View>
        ) : null}

        <SelectorGustos seleccion={seleccion} onChange={setSeleccion} />
      </ScrollView>

      {/* Footer sticky */}
      <View style={s.footer}>
        <Pressable
          style={[
            s.primaryButton,
            (faltan || saveMutation.isPending) && s.primaryButtonDisabled,
          ]}
          onPress={handleGuardar}
          disabled={faltan || saveMutation.isPending}
        >
          {saveMutation.isPending ? (
            <ActivityIndicator color={c.onPrimary} />
          ) : (
            <>
              <Text style={s.primaryButtonText}>
                {editando ? t('comun.guardarCambios') : t('prefs.empezar')}
              </Text>
              <ArrowRight size={18} color={c.onPrimary} />
            </>
          )}
        </Pressable>
        {seleccion.length > 0 && !saveMutation.isPending ? (
          <Pressable onPress={() => setSeleccion([])}>
            <Text style={s.resetText}>{t('prefs.restablecer')}</Text>
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
}
