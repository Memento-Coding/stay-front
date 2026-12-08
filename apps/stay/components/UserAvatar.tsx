import { useState, useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@stay/ui';
import { User } from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import { t } from '@stay/i18n';

type Props = {
  /** Diámetro del avatar en px. */
  size?: number;
  /** Color de fondo cuando no hay foto (fallback a icono/iniciales). */
  backgroundColor: string;
  /** Color del icono / iniciales sobre el fondo. */
  foregroundColor: string;
  /** Estilo extra del contenedor (p.ej. borde). */
  style?: ViewStyle;
};

/**
 * Avatar único de la app. Lee `foto_perfil` y `nombre` del authStore
 * (fuente única), así cualquier cambio de foto se refleja en todas las
 * pantallas sin tocarlas una por una.
 *
 * Prioridad de renderizado:
 *   1. Foto de perfil (si existe y carga sin error).
 *   2. Iniciales del nombre.
 *   3. Icono genérico de usuario.
 */
export function UserAvatar({
  size = 40,
  backgroundColor,
  foregroundColor,
  style,
}: Props) {
  const usuario = useAuthStore((s) => s.usuario);
  const [imageError, setImageError] = useState(false);

  const foto = usuario?.foto_perfil ?? null;
  const nombre = usuario?.nombre ?? '';

  // Reinicia el estado de error cuando cambia la URL (p.ej. el usuario sube
  // una foto nueva tras una que falló), para reintentar el render de imagen.
  useEffect(() => {
    setImageError(false);
  }, [foto]);

  const container: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  if (foto && !imageError) {
    return (
      <View style={[container, style]}>
        <Image
          source={{ uri: foto }}
          style={{ width: size, height: size }}
          contentFit="cover"
          transition={150}
          onError={() => setImageError(true)}
          accessibilityLabel={t('comun.fotoPerfil')}
        />
      </View>
    );
  }

  const initials = getInitials(nombre);
  if (initials) {
    return (
      <View style={[container, style]}>
        <Text
          style={{
            color: foregroundColor,
            fontSize: size * 0.4,
            fontWeight: '700',
          }}
        >
          {initials}
        </Text>
      </View>
    );
  }

  return (
    <View style={[container, style]}>
      <User size={size * 0.5} color={foregroundColor} />
    </View>
  );
}

/** Deriva hasta dos iniciales (primera y última palabra) del nombre. */
function getInitials(nombre: string): string {
  const parts = nombre.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0]!.charAt(0).toUpperCase();
  return (
    parts[0]!.charAt(0).toUpperCase() +
    parts[parts.length - 1]!.charAt(0).toUpperCase()
  );
}
