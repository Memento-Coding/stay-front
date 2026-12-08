import { View, Pressable, TextInput, StyleSheet, AccessibilityInfo } from 'react-native';
import { memo, useCallback, useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';
import { Text } from '@stay/ui';
import { useTheme } from '@stay/theme';
import { spacing, borderRadius, typography } from '@stay/styles';
import { Search } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UserAvatar } from '../../../../components/UserAvatar';
import { t } from '@stay/i18n';
import { FOTOS_PORTADA } from '../../../../utils/portada';

/** Tiempo que se queda cada foto antes de pasar a la siguiente. */
const INTERVALO_MS = 6000;

type HeroPortadaProps = {
  nombre?: string;
  onSubmit: (query: string) => void;
  onAvatarPress: () => void;
};

/**
 * Portada de Home: carrusel de fotos de Colombia a sangre (cambia cada 6 s
 * con un fundido) con saludo, titular grande y buscador
 * flotante superpuesto. Es la "apuesta visual" de la pantalla (frontend-design:
 * un héroe real en vez del logo + fila de chips). El buscador mantiene su
 * estado local para no re-renderizar el resto de la Home al escribir.
 */
function HeroPortadaBase({ nombre, onSubmit, onAvatarPress }: HeroPortadaProps) {
  const { palette } = useTheme();
  const c = palette.colors;
  const [consulta, setConsulta] = useState('');
  const [indice, setIndice] = useState(0);
  const [reducirMovimiento, setReducirMovimiento] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReducirMovimiento);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReducirMovimiento);
    return () => sub.remove();
  }, []);

  // El carrusel solo avanza con la Home en pantalla y sin "reducir movimiento".
  useFocusEffect(
    useCallback(() => {
      if (reducirMovimiento) return;
      const id = setInterval(
        () => setIndice((i) => (i + 1) % FOTOS_PORTADA.length),
        INTERVALO_MS,
      );
      return () => clearInterval(id);
    }, [reducirMovimiento]),
  );

  const actual = FOTOS_PORTADA[indice];

  // Saludo según la hora, con un emoji que lo acompaña.
  const [saludo, emoji] = (() => {
    const h = new Date().getHours();
    if (h < 12) return [t('home.buenosDias'), h < 5 ? '🌙' : '☀️'];
    if (h < 19) return [t('home.buenasTardes'), '🌤️'];
    return [t('home.buenasNoches'), '🌙'];
  })();

  const buscar = () => {
    const q = consulta.trim();
    if (q) onSubmit(q);
  };

  return (
    <View style={styles.hero}>
      <Image
        source={actual.foto}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={{ duration: 900, effect: 'cross-dissolve' }}
        accessible
        accessibilityRole="image"
        accessibilityLabel={actual.lugar}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.35)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.6)']}
        locations={[0, 0.35, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView edges={['top']} style={styles.safe}>
        {/* Barra superior: marca + avatar */}
        <View style={styles.topBar}>
          <Text style={styles.brand}>STAY</Text>
          <Pressable
            onPress={onAvatarPress}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={t('comun.miPerfil')}
          >
            <UserAvatar size={40} backgroundColor="rgba(255,255,255,0.22)" foregroundColor="#FFFFFF" />
          </Pressable>
        </View>

        {/* Saludo + titular */}
        <View style={styles.titleBlock}>
          <Text style={styles.saludo}>
            {saludo}{nombre ? `, ${nombre}` : ''} {emoji}
          </Text>
          <Text style={styles.titular} accessibilityRole="header">
            {t('home.descubre')}
          </Text>
        </View>

        {/* Buscador flotante */}
        <View style={[styles.search, { backgroundColor: c.surface }]}>
          <Search size={20} color={c.text.tertiary} />
          <TextInput
            style={[styles.searchInput, { color: c.text.primary }]}
            value={consulta}
            onChangeText={setConsulta}
            onSubmitEditing={buscar}
            placeholder={t('home.buscarPlaceholder')}
            placeholderTextColor={c.text.tertiary}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel={t('comun.buscarLugaresEventos')}
            accessibilityHint={t('home.buscarHint')}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 360,
    overflow: 'hidden',
    backgroundColor: '#03123E',
  },
  safe: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'space-between',
    paddingBottom: spacing.xl,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1,
  },
  titleBlock: {
    gap: 2,
  },
  saludo: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  titular: {
    color: '#FFFFFF',
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    // Las fotos del carrusel tienen cielos y zonas claras: la sombra mantiene
    // el texto legible sobre cualquiera.
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.lg,
    minHeight: 54,
    // Sombra sutil para que flote sobre la foto.
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.md,
    paddingVertical: spacing.md,
  },
});

export const HeroPortada = memo(HeroPortadaBase);
