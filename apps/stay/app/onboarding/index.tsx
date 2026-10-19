import { View, Image } from 'react-native';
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

            <View style={styles.pagination}>
              <PaginationDots count={TOTAL_SLIDES} activeIndex={currentPage} />
            </View>

            <Button 
              style={styles.button} 
              textStyle={styles.textButton}
              onPress={() => goToNextPage(currentPage)}
            >
              {slide.buttonText}
            </Button>
          </View>
        ))}
      </PagerView>
    </SafeAreaView>
  );
}
