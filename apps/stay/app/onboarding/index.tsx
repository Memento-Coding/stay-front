import { View, Image, Pressable, StyleSheet, Platform } from 'react-native';
import { Text } from '@stay/ui';
import PagerView from 'react-native-pager-view';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { useOnboardingStore } from '@stay/store';
import { ONBOARDING_SLIDES, TOTAL_SLIDES } from '../../utils/onBoarding/constants';
import { t } from '@stay/i18n';

/**
 * Onboarding "inmersivo": foto a sangre por slide, degradado oscuro abajo
 * para que el texto blanco se lea sobre cualquier foto, barras de progreso
 * arriba y "Saltar".
 *
 * Las fotos van dentro de PagerView (se deslizan); los controles van fuera,
 * fijos sobre el carrusel: dentro de PagerView, Android no los expone en el
 * árbol de accesibilidad (TalkBack y las pruebas E2E no los encontraban).
 *
 * Colores fijos (no del tema): la pantalla siempre va sobre foto oscura.
 */
const BLANCO = '#FFFFFF';
const CORAL = '#F47B62';
const SOBRE_CORAL = '#06140F';
const FONDO = '#06140F';
const SERIF = Platform.select({ ios: 'Georgia', default: 'serif' });

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const pagerRef = useRef<PagerView>(null);
  const [pagina, setPagina] = useState(0);
  const setHasSeenOnboarding = useOnboardingStore((s) => s.setHasSeenOnboarding);

  const slide = ONBOARDING_SLIDES[pagina] ?? ONBOARDING_SLIDES[0]!;
  const esUltima = pagina >= TOTAL_SLIDES - 1;

  const terminar = () => {
    setHasSeenOnboarding(true);
    router.replace('/auth/login');
  };

  const siguiente = () => {
    if (esUltima) terminar();
    else pagerRef.current?.setPage(pagina + 1);
  };

  return (
    <View style={styles.container}>
      <PagerView
        ref={pagerRef}
        style={StyleSheet.absoluteFill}
        initialPage={0}
        onPageSelected={(e) => setPagina(e.nativeEvent.position)}
      >
        {ONBOARDING_SLIDES.map((s) => (
          <View key={s.id} style={styles.slide}>
            <Image source={s.image} style={styles.foto} resizeMode="cover" />
          </View>
        ))}
      </PagerView>

      <LinearGradient
        pointerEvents="none"
        colors={['rgba(6,20,15,0.55)', 'rgba(6,20,15,0)', 'rgba(6,20,15,0)', 'rgba(6,20,15,0.92)', FONDO]}
        locations={[0, 0.22, 0.42, 0.78, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Arriba: progreso, marca y "Saltar". */}
      <View style={[styles.arriba, { top: insets.top + 12 }]} pointerEvents="box-none">
        <View style={styles.barras} accessibilityLabel={t('onboarding.paso', { n: pagina + 1, total: TOTAL_SLIDES })}>
          {ONBOARDING_SLIDES.map((s, i) => (
            <View
              key={s.id}
              style={[styles.barra, { backgroundColor: i <= pagina ? BLANCO : 'rgba(255,255,255,0.3)' }]}
            />
          ))}
        </View>
        <View style={styles.filaMarca}>
          <Text style={styles.marca}>STAY</Text>
          {!esUltima ? (
            <Pressable
              onPress={terminar}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={t('onboarding.saltar')}
              testID="onboarding-saltar"
            >
              <Text style={styles.saltar}>{t('onboarding.saltar')}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Abajo: título, descripción, contador y botón. */}
      <View style={[styles.abajo, { bottom: insets.bottom + 32 }]} pointerEvents="box-none">
        <Text style={styles.titulo} accessibilityRole="header">
          {t(slide.title)}
        </Text>
        <Text style={styles.cuerpo}>{t(slide.body)}</Text>
        <View style={styles.filaBoton}>
          <Text style={styles.contador}>
            {pagina + 1} de {TOTAL_SLIDES}
          </Text>
          <Pressable
            onPress={siguiente}
            accessibilityRole="button"
            accessibilityLabel={t(slide.buttonText)}
            testID="onboarding-siguiente"
            style={({ pressed }) => [styles.boton, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.botonTexto}>{t(slide.buttonText)}</Text>
            <ArrowRight size={18} color={SOBRE_CORAL} strokeWidth={2.4} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: FONDO,
  },
  slide: {
    flex: 1,
  },
  foto: {
    width: '100%',
    height: '100%',
  },
  arriba: {
    position: 'absolute',
    left: 20,
    right: 20,
    gap: 14,
  },
  barras: {
    flexDirection: 'row',
    gap: 6,
  },
  barra: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  filaMarca: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 44,
  },
  marca: {
    color: BLANCO,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 2,
  },
  saltar: {
    color: BLANCO,
    fontSize: 15,
    fontWeight: '600',
  },
  abajo: {
    position: 'absolute',
    left: 24,
    right: 24,
    gap: 14,
  },
  titulo: {
    color: BLANCO,
    fontFamily: SERIF,
    fontSize: 44,
    lineHeight: 48,
    fontWeight: '700',
  },
  cuerpo: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 17,
    lineHeight: 25,
  },
  filaBoton: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contador: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
  },
  boton: {
    height: 56,
    paddingHorizontal: 26,
    borderRadius: 28,
    backgroundColor: CORAL,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  botonTexto: {
    color: SOBRE_CORAL,
    fontSize: 16,
    fontWeight: '600',
  },
});
