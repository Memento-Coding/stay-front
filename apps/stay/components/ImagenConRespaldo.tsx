import { useState } from 'react';
import { View, type StyleProp, type ImageStyle, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Building2, PartyPopper } from 'lucide-react-native';
import { useTheme } from '@stay/theme';

type Tipo = 'lugar' | 'evento';

// Imágenes genéricas por tipo. Se elige una de forma estable según el id, para
// que las tarjetas sin foto no se vean todas iguales.
const RESPALDOS: Record<Tipo, string[]> = {
  lugar: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop',
  ],
  evento: [
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop',
  ],
};

function hash(texto: string): number {
  let h = 0;
  for (let i = 0; i < texto.length; i++) h = (h * 31 + texto.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * True si la URL es una foto de banco de imágenes (CC0) asignada por categoría
 * y no una foto del propio negocio. La app lo indica con "Foto de referencia".
 */
export function esFotoReferencia(uri?: string | null): boolean {
  return !!uri && uri.includes('/stock/');
}

/** Imagen genérica estable para un id. */
export function imagenRespaldo(tipo: Tipo, id: string): string {
  const lista = RESPALDOS[tipo];
  return lista[hash(id) % lista.length]!;
}

interface ImagenConRespaldoProps {
  /** URL propia de la entidad; si falta o falla, se usa una genérica. */
  uri?: string | null;
  /** Id de la entidad: elige la imagen genérica y recicla la vista en listas. */
  id: string;
  tipo: Tipo;
  style: StyleProp<ImageStyle>;
  /** Sin etiqueta la imagen es decorativa y el lector la omite. */
  accessibilityLabel?: string;
}

/**
 * Imagen con carga diferida y caché en disco (expo-image) y una cadena de
 * respaldo: foto propia → genérica del tipo → recuadro con icono. El último
 * paso cubre la falta de red, en la que también fallaría la genérica.
 */
export function ImagenConRespaldo({ uri, id, tipo, style, accessibilityLabel }: ImagenConRespaldoProps) {
  const { palette } = useTheme();
  const [intento, setIntento] = useState(0);
  const fuentes = [uri, imagenRespaldo(tipo, id)].filter((u): u is string => Boolean(u));
  const fuente = fuentes[intento];

  if (!fuente) {
    const Icono = tipo === 'evento' ? PartyPopper : Building2;
    return (
      <View
        style={[
          style as StyleProp<ViewStyle>,
          { backgroundColor: palette.colors.surfaceTint, alignItems: 'center', justifyContent: 'center' },
        ]}
        accessible={Boolean(accessibilityLabel)}
        accessibilityRole={accessibilityLabel ? 'image' : undefined}
        accessibilityLabel={accessibilityLabel}
        importantForAccessibility={accessibilityLabel ? 'auto' : 'no-hide-descendants'}
      >
        <Icono size={28} color={palette.colors.text.tertiary} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri: fuente }}
      style={[style, { backgroundColor: palette.colors.surfaceTint }]}
      contentFit="cover"
      transition={200}
      cachePolicy="memory-disk"
      recyclingKey={`${id}-${intento}`}
      onError={() => setIntento((i) => i + 1)}
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
    />
  );
}
