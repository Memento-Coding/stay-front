import { View, Text, Image, Pressable } from 'react-native';
import { useOnboardingStyles } from './onBoardingStyles';
// import { Button } from 'ui';
import PagerView from 'react-native-pager-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRef, useState } from 'react';
import PaginationDots from './components/PaginationDots';

import Image1 from '../assets/onboarding/image1.svg';
import Image2 from '../assets/onboarding/image2.svg';
import Image3 from '../assets/onboarding/image3.svg';

//TODO: Pasar las imagenes a svg para mejor calidad
//TODO: Arreglar el size del texto del boton de acuerdo al tamaño de pantalla
export default function App() {
  const styles = useOnboardingStyles();
  const pagerRef = useRef<PagerView>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const goToNextPage = (currentPage: number) => {
    pagerRef.current?.setPage(currentPage + 1);
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <PagerView
        ref={pagerRef}
        style={styles.pagerView}
        initialPage={0}
        onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
      >
        <View key="1" style={{ flex: 1 }}>
          <Image
            source={require('../assets/onboarding/image1.webp')}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.title}>
            Explora el{'\n'}mundo
          </Text>

          <View style={styles.pagination}>
            <PaginationDots count={3} activeIndex={currentPage} />
          </View>

          <Pressable style={styles.button} onPress={() => goToNextPage(0)}>
            <Text style={styles.textButton}>Siguiente</Text>
          </Pressable>
        </View>
        <View key="2" style={{ flex: 1 }}>
          <Image
            source={require('../assets/onboarding/image2.webp')}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.title}>
            Visita{'\n'}
            nuevos{'\n'}
            lugares
          </Text>

          <View style={styles.pagination}>
            <PaginationDots count={3} activeIndex={currentPage} />
          </View>

          <Pressable style={styles.button} onPress={() => goToNextPage(1)}>
            <Text style={styles.textButton}>Siguiente</Text>
          </Pressable>
        </View>
        <View key="3" style={{ flex: 1 }}>
          <Image
            source={require('../assets/onboarding/image3.webp')}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.title}>
            Planifica{'\n'}tu viaje
          </Text>

          <View style={styles.pagination}>
            <PaginationDots count={3} activeIndex={currentPage} />
          </View>

          <Pressable style={styles.button}>
            <Text style={styles.textButton}>Explorar</Text>
          </Pressable>
        </View>
      </PagerView>
    </SafeAreaView>
  );
}
