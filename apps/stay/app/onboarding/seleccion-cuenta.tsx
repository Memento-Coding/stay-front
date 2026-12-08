import { useEffect, useState } from 'react';
import { View, ScrollView, Pressable, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text } from '@stay/ui';
import { createOnboardingRolStyles, type OnboardingRolStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Store,
  Lightbulb,
  Info,
  Map,
  Ticket,
  BarChart3,
  BadgeCheck,
  User,
} from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { useAsignarRolMutation, type Rol } from '@stay/auth';
import { postAuthRoute } from '../../utils/auth/redirectByRole';
import { t } from '@stay/i18n';

export default function SeleccionCuentaScreen() {
  const router = useRouter();
  const s = useThemedStyles(createOnboardingRolStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const usuario = useAuthStore((st) => st.usuario);
  const hydrated = useAuthStore((st) => st.hydrated);
  const isAuthenticated = useAuthStore((st) => st.isAuthenticated);
  const logout = useAuthStore((st) => st.logout);

  const [seleccion, setSeleccion] = useState<Rol | null>(null);
  const asignarRol = useAsignarRolMutation();

  useEffect(() => {
    if (!hydrated) return;
    // Sin sesión → volver al login
    if (!isAuthenticated) {
      router.replace('/auth/login');
      return;
    }
    // Ya tiene rol → continuar según el rol asignado
    if (usuario?.rol != null) {
      router.replace(postAuthRoute(usuario) as never);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, isAuthenticated, usuario?.rol]);

  if (!hydrated || !isAuthenticated) {
    return (
      <SafeAreaView style={s.centerBox}>
        <ActivityIndicator color={c.secondary} />
        <Text style={s.stateText}>{t('onboarding.preparando')}</Text>
      </SafeAreaView>
    );
  }

  const handleContinuar = () => {
    if (!seleccion || asignarRol.isPending) return;
    if (seleccion === 'Usuario') {
      // Asigna el rol; al refrescarse el store, el guard de arriba redirige
      // a /preferencias (postAuthRoute). Dejamos una navegación explícita de
      // respaldo por si el guard no corre (p.ej. rol ya era 'Usuario').
      asignarRol.mutate(
        { rol: 'Usuario' },
        { onSuccess: () => router.replace('/preferencias') },
      );
    } else {
      // El rol de propietario se asigna en la pantalla 2 junto a los documentos.
      router.push('/onboarding/verificacion-propietario');
    }
  };

  const canContinue = seleccion != null && !asignarRol.isPending;

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.topBar}>
          <View style={s.brandRow}>
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : null)}
              hitSlop={10}
            >
              <ArrowLeft size={22} color={c.onSurface} />
            </Pressable>
            <Text style={s.brand}>Stay</Text>
            <Text style={s.brandMuted}>{t('onboarding.configInicial')}</Text>
          </View>
          <Pressable
            style={s.avatar}
            onPress={logout}
            accessibilityRole="button"
            accessibilityLabel={t('perfil.cerrarSesion')}
            hitSlop={10}
          >
            <User size={18} color={c.onPrimary} />
          </Pressable>
        </View>

        {/* Stepper (paso 1 de 2 del onboarding de usuario) */}
        <View style={s.stepRow}>
          <View style={s.stepPill}>
            <View style={s.stepDot} />
            <Text style={s.stepText}>{t('onboarding.paso1')}</Text>
          </View>
          <Text style={s.stepMeta}>{t('onboarding.cuenta')}</Text>
        </View>
        <View style={s.segments}>
          <View style={[s.segment, s.segmentCurrent]} />
          <View style={s.segment} />
        </View>

        {/* Título */}
        <Text style={s.title}>{t('cuenta.titulo')}</Text>
        <Text style={s.subtitle}>
          {t('cuenta.subtitulo')}
        </Text>

        {/* Helper pill */}
        <View style={s.helperPill}>
          <Lightbulb size={15} color={c.primary} />
          <Text style={s.helperPillText}>
            {t('cuenta.unaVez')}
          </Text>
        </View>

        {/* Error banner */}
        {asignarRol.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {asignarRol.error?.message ??
                t('cuenta.errRol')}
            </Text>
          </View>
        ) : null}

        {/* Role card: Usuario */}
        <RoleCard
          styles={s}
          selected={seleccion === 'Usuario'}
          onPress={() => setSeleccion('Usuario')}
          icon={<Compass size={24} color={c.primary} />}
          titulo={t('cuenta.usuarioTitulo')}
          kicker={t('cuenta.usuarioKicker')}
          descripcion={t('cuenta.usuarioDesc')}
          tags={[
            { icon: <Map size={13} color={c.primary} />, label: t('cuenta.rutas') },
            {
              icon: <Ticket size={13} color={c.secondary} />,
              label: t('cuenta.reservas'),
            },
          ]}
        />

        {/* Role card: Propietario */}
        <RoleCard
          styles={s}
          selected={seleccion === 'Propietario'}
          onPress={() => setSeleccion('Propietario')}
          icon={<Store size={24} color={c.primary} />}
          titulo={t('cuenta.propTitulo')}
          kicker="Partner & Host"
          kickerAlt
          descripcion={t('cuenta.propDesc')}
          tags={[
            {
              icon: <BarChart3 size={13} color={c.primary} />,
              label: t('cuenta.panel'),
            },
            {
              icon: <BadgeCheck size={13} color={c.secondary} />,
              label: t('cuenta.verificado'),
            },
          ]}
        />

        {/* Footnote */}
        <View style={s.footnote}>
          <Info size={18} color={c.secondary} />
          <Text style={s.footnoteText}>
            {t('cuenta.nota')}
          </Text>
        </View>
      </ScrollView>

      {/* Footer sticky */}
      <View style={s.footer}>
        <Pressable
          style={[s.primaryButton, !canContinue && s.primaryButtonDisabled]}
          onPress={handleContinuar}
          disabled={!canContinue}
          accessibilityRole="button"
        >
          {asignarRol.isPending ? (
            <ActivityIndicator color={c.onPrimary} />
          ) : (
            <>
              <Text style={s.primaryButtonText}>{t('comun.continuar')}</Text>
              <ArrowRight size={20} color={c.onPrimary} />
            </>
          )}
        </Pressable>
        <Pressable
          style={s.tertiaryAction}
          onPress={explicarTiposDeCuenta}
          accessibilityRole="button"
          accessibilityHint={t('cuenta.explicaHint')}
        >
          <Text style={s.tertiaryActionText}>
            {t('cuenta.dudas')}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

/** Antes el enlace no hacía nada al tocarlo. */
function explicarTiposDeCuenta() {
  Alert.alert(
    t('cuenta.tipos'),
    t('cuenta.tiposTexto'),
    [{ text: t('comun.entendido') }],
  );
}

type RoleTag = { icon: React.ReactNode; label: string };

function RoleCard({
  styles: s,
  selected,
  onPress,
  icon,
  titulo,
  kicker,
  kickerAlt,
  descripcion,
  tags,
}: {
  styles: OnboardingRolStyles;
  selected: boolean;
  onPress: () => void;
  icon: React.ReactNode;
  titulo: string;
  kicker: string;
  kickerAlt?: boolean;
  descripcion: string;
  tags: RoleTag[];
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      // Sin etiqueta, VoiceOver solo anuncia "radio button" para ambas tarjetas.
      accessibilityLabel={titulo}
      accessibilityHint={descripcion}
      accessibilityState={{ checked: selected }}
      style={[s.roleCard, selected && s.roleCardSelected]}
    >
      <View style={s.roleCardTop}>
        <View style={s.roleCardLead}>
          <View style={s.roleIconBadge}>{icon}</View>
          <View style={s.flex1}>
            <Text style={s.roleTitle}>{titulo}</Text>
            <Text style={[s.roleKicker, kickerAlt && s.roleKickerAlt]}>
              {kicker}
            </Text>
          </View>
        </View>
        <View
          style={[
            s.radioIndicator,
            selected && s.radioIndicatorSelected,
          ]}
        >
          <View style={[s.radioDot, selected && s.radioDotSelected]} />
        </View>
      </View>
      <Text style={s.roleDescription}>{descripcion}</Text>
      <View style={s.roleTags}>
        {tags.map((t) => (
          <View key={t.label} style={s.roleTag}>
            {t.icon}
            <Text style={s.roleTagText}>{t.label}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}
