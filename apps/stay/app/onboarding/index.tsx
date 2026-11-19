import { View, Image, StyleSheet } from 'react-native';
import { useOnboardingStyles, Button, Text } from '@stay/ui';
import PagerView from 'react-native-pager-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRef, useState } from 'react';
import PaginationDots from '../../components/PaginationDots';
import { ONBOARDING_SLIDES, TOTAL_SLIDES } from '../../utils/onBoarding/constants'
import { router } from 'expo-router';
import { useOnboardingStore } from '@stay/store';

export default function OnboardingScreen() {
  const styles = useOnboardingStyles();
  const pagerRef = useRef<PagerView>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const setHasSeenOnboarding = useOnboardingStore((s) => s.setHasSeenOnboarding);
  const { position, left, bottom, width, height, ...estiloBoton } = StyleSheet.flatten(styles.button);
  const posicionBoton = { position, left, bottom, width, height };

  const goToNextPage = (currentPage: number) => {
    if (currentPage < TOTAL_SLIDES - 1) {
      pagerRef.current?.setPage(currentPage + 1);
    } else {
      setHasSeenOnboarding(true);
      router.replace('/auth/login');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <PagerView
        ref={pagerRef}
        style={styles.pagerView}
        initialPage={0}
        onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
      >
        {ONBOARDING_SLIDES.map((slide) => (
          <View key={slide.id} style={{ flex: 1 }}>
            <Image
              source={slide.image}
              style={styles.image}
              resizeMode="cover"
            />
            <Text style={styles.title}>
              {slide.title}
            </Text>
          </View>
        ))}
      </PagerView>

      {/*
        Los puntos y el botón van fuera de PagerView: dentro de sus páginas,
        Android no los expone en el árbol de accesibilidad (TalkBack y las
        pruebas E2E no encontraban el botón). Al ser absolutos respecto a la
        pantalla, quedan en el mismo sitio que antes.
      */}
      <View style={styles.pagination}>
        <PaginationDots count={TOTAL_SLIDES} activeIndex={currentPage} />
      </View>

      {/* El Button aplica `style` a su vista interna, no al área táctil: la
          posición va en un contenedor para que el botón (y su testID) tenga
          el tamaño real en el árbol de accesibilidad. */}
      <View style={posicionBoton}>
        <Button
          testID="onboarding-siguiente"
          style={[estiloBoton, { height }]}
          textStyle={styles.textButton}
          onPress={() => goToNextPage(currentPage)}
        >
          {ONBOARDING_SLIDES[currentPage]?.buttonText ?? 'Siguiente'}
        </Button>
      </View>
    </SafeAreaView>
  );
}
