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
        <Text style={s.stateText}>Preparando tu experiencia...</Text>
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
            <Text style={s.brandMuted}>· Configuración inicial</Text>
          </View>
          <Pressable
            style={s.avatar}
            onPress={logout}
            accessibilityRole="button"
            accessibilityLabel="Cerrar sesión"
            hitSlop={10}
          >
            <User size={18} color={c.onPrimary} />
          </Pressable>
        </View>

        {/* Stepper (paso 1 de 2 del onboarding de usuario) */}
        <View style={s.stepRow}>
          <View style={s.stepPill}>
            <View style={s.stepDot} />
            <Text style={s.stepText}>Paso 1 de 2 · Tipo de cuenta</Text>
          </View>
          <Text style={s.stepMeta}>Cuenta</Text>
        </View>
        <View style={s.segments}>
          <View style={[s.segment, s.segmentCurrent]} />
          <View style={s.segment} />
        </View>

        {/* Título */}
        <Text style={s.title}>¿Cómo quieres usar Stay?</Text>
        <Text style={s.subtitle}>
          Elige el tipo de cuenta para personalizar tu experiencia.
        </Text>

        {/* Helper pill */}
        <View style={s.helperPill}>
          <Lightbulb size={15} color={c.primary} />
          <Text style={s.helperPillText}>
            Aparece una sola vez tras el primer acceso
          </Text>
        </View>

        {/* Error banner */}
        {asignarRol.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {asignarRol.error?.message ??
                'No se pudo asignar tu rol. Inténtalo de nuevo.'}
            </Text>
          </View>
        ) : null}

        {/* Role card: Usuario */}
        <RoleCard
          styles={s}
          selected={seleccion === 'Usuario'}
          onPress={() => setSeleccion('Usuario')}
          icon={<Compass size={24} color={c.primary} />}
          titulo="Soy usuario"
          kicker="Turismo"
          descripcion="Quiero descubrir negocios y lugares, y disfrutar de la plataforma."
          tags={[
            { icon: <Map size={13} color={c.primary} />, label: 'Rutas y spots' },
            {
              icon: <Ticket size={13} color={c.secondary} />,
              label: 'Reservas directas',
            },
          ]}
        />

        {/* Role card: Propietario */}
        <RoleCard
          styles={s}
          selected={seleccion === 'Propietario'}
          onPress={() => setSeleccion('Propietario')}
          icon={<Store size={24} color={c.primary} />}
          titulo="Soy propietario"
          kicker="Partner & Host"
          kickerAlt
          descripcion="Quiero registrar y administrar mi negocio dentro de Stay."
          tags={[
            {
              icon: <BarChart3 size={13} color={c.primary} />,
              label: 'Panel analítico',
            },
            {
              icon: <BadgeCheck size={13} color={c.secondary} />,
              label: 'Perfil verificado',
            },
          ]}
        />

        {/* Footnote */}
        <View style={s.footnote}>
          <Info size={18} color={c.secondary} />
          <Text style={s.footnoteText}>
            Podrás solicitar o cambiar tu rol comercial en cualquier momento
            desde los ajustes de tu perfil.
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
              <Text style={s.primaryButtonText}>Continuar</Text>
              <ArrowRight size={20} color={c.onPrimary} />
            </>
          )}
        </Pressable>
        <Pressable
          style={s.tertiaryAction}
          onPress={explicarTiposDeCuenta}
          accessibilityRole="button"
          accessibilityHint="Explica la diferencia entre cuenta de usuario y de propietario."
        >
          <Text style={s.tertiaryActionText}>
            ¿Tienes dudas sobre los tipos de cuenta?
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

/** Antes el enlace no hacía nada al tocarlo. */
function explicarTiposDeCuenta() {
  Alert.alert(
    'Tipos de cuenta',
    'Usuario: para viajar. Explora lugares y eventos, deja reseñas y arma ' +
      'itinerarios con IA.\n\n' +
      'Propietario: para negocios. Registra tus propiedades, crea eventos y ' +
      'revisa las reseñas que reciben. Te pediremos el NIT y la cédula para ' +
      'verificar el negocio; puedes subirlos más tarde.',
    [{ text: 'Entendido' }],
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
