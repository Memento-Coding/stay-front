import { ScrollView, View, StyleSheet } from 'react-native';
import { createHomeStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { useCallback, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@stay/store';
import { HeroPortada } from './components/HeroPortada';
import { CategoriesSection } from './components/CategoriesSection';
import { EventsSection } from './components/EventsSection';
import { PlacesSection } from './components/PlacesSection';
import { usePropiedadesView } from '../../../hooks/usePropiedadesView';
import { useEventosView } from '../../../hooks/useEventosView';
import { useCategoriasOrdenadas } from '../../../utils/preferencias/hooks';
import { tomarRutaPendiente } from '../../../utils/compartir';

/**
 * Pantalla principal (Home) — lenguaje "Editorial Inmersivo".
 *
 * Abre con una portada fotográfica a sangre (HeroPortada) que integra saludo,
 * titular y buscador. Debajo: intereses (chips), carrusel de eventos como
 * tarjetas inmersivas y alojamientos como lista editorial. Todo resiliente sin
 * foto. Orquesta; cada sección gestiona su estado con los primitivos
 * compartidos.
 */
export default function HomeScreen() {
  const router = useRouter();

  // Si la persona llegó por un enlace compartido sin sesión, al terminar el
  // login/registro la llevamos al lugar o evento que le compartieron.
  useEffect(() => {
    const ruta = tomarRutaPendiente();
    if (ruta) router.push(ruta as never);
  }, [router]);
  const usuario = useAuthStore((s) => s.usuario);
  const propiedades = usePropiedadesView();
  const eventos = useEventosView();
  const categorias = useCategoriasOrdenadas(usuario?.id_usuario);
  const homeStyles = useThemedStyles(createHomeStyles);

  const explorar = useCallback(
    (params: Record<string, string>) =>
      router.push({ pathname: '/(tabs)/explore', params }),
    [router],
  );
  const onSearch = useCallback((q: string) => explorar({ q }), [explorar]);
  const verCategorias = useCallback(() => explorar({}), [explorar]);
  const seleccionarCategoria = useCallback(
    (slug: string) => explorar({ categoria: slug }),
    [explorar],
  );
  const verEventos = useCallback(() => explorar({ tipo: 'evento' }), [explorar]);
  const verLugares = useCallback(() => explorar({ tipo: 'lugar' }), [explorar]);
  const abrirEvento = useCallback(
    (id: string) => router.push({ pathname: '/evento/[id]', params: { id } }),
    [router],
  );
  const abrirLugar = useCallback(
    (id: string) => router.push({ pathname: '/place/[id]', params: { id } }),
    [router],
  );
  const abrirPerfil = useCallback(() => router.push('/(tabs)/profile'), [router]);

  const nombre = usuario?.nombre?.split(' ')[0];
  // Foto del hero: la del primer alojamiento con imagen; si no hay, el hero
  // cae a su degradado de marca (resiliente).
  const fotoHero = propiedades.items.find((p) => p.foto)?.foto ?? null;

  return (
    <View style={homeStyles.container}>
      <ScrollView
        style={homeStyles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <HeroPortada
          nombre={nombre}
          foto={fotoHero}
          onSubmit={onSearch}
          onAvatarPress={abrirPerfil}
        />

        <View style={styles.body}>
          <CategoriesSection
            categorias={categorias}
            onVerTodo={verCategorias}
            onSelect={seleccionarCategoria}
          />

          <EventsSection
            eventos={eventos}
            onVerTodos={verEventos}
            onEmptyAction={verEventos}
            onSelect={abrirEvento}
          />

          <PlacesSection
            propiedades={propiedades}
            onVerTodas={verLugares}
            onEmptyAction={verLugares}
            onSelect={abrirLugar}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 120,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
});
