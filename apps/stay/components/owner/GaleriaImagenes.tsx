import { useState } from 'react';
import { View, Image, Pressable, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { ImagePlus, X } from 'lucide-react-native';
import { decorativo } from '../../utils/owner/a11y';
import { t } from '@stay/i18n';

export const MAX_IMAGENES = 5;

interface GaleriaImagenesProps {
  /** URIs locales de las imágenes elegidas. */
  imagenes: string[];
  onChange: (imagenes: string[]) => void;
  label?: string;
}

/**
 * Selector de hasta 5 imágenes de la galería del dispositivo.
 *
 * Solo visual: el backend recibe `foto` como URL y no hay endpoint para subir
 * imágenes de propiedades o eventos, así que estas URIs locales no se envían.
 */
export function GaleriaImagenes({ imagenes, onChange, label = t('galeria.titulo') }: GaleriaImagenesProps) {
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const [abriendo, setAbriendo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const restantes = MAX_IMAGENES - imagenes.length;

  const agregar = async () => {
    if (restantes <= 0 || abriendo) return;
    setError(null);
    setAbriendo(true);
    try {
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: restantes,
        orderedSelection: true,
        quality: 0.8,
      });
      if (res.canceled || !res.assets) return;
      // En web `selectionLimit` no aplica: se recorta aquí.
      const nuevas = res.assets
        .map((a) => a.uri)
        .filter((uri) => !imagenes.includes(uri))
        .slice(0, restantes);
      if (res.assets.length > restantes) {
        setError(t('galeria.max', { n: restantes, max: MAX_IMAGENES }));
      }
      onChange([...imagenes, ...nuevas]);
    } catch {
      setError(t('galeria.errAbrir'));
    } finally {
      setAbriendo(false);
    }
  };

  const quitar = (uri: string) => {
    setError(null);
    onChange(imagenes.filter((x) => x !== uri));
  };

  return (
    <View>
      <View
        style={s.sectionHeaderRow}
        accessible
        accessibilityRole="header"
        accessibilityLabel={`${label}, ${imagenes.length} de ${MAX_IMAGENES} imágenes`}
      >
        <Text style={s.inputLabel}>{label}</Text>
        <Text style={s.metaText}>
          {imagenes.length} / {MAX_IMAGENES}
        </Text>
      </View>

      <View style={s.galleryGrid}>
        {imagenes.map((uri, i) => (
          <View key={uri} style={s.galleryTile}>
            <Image
              source={{ uri }}
              style={s.galleryImage}
              accessible
              accessibilityRole="image"
              accessibilityLabel={t(i === 0 ? 'galeria.imagenPortada' : 'galeria.imagen', { i: i + 1, n: imagenes.length })}
            />
            {i === 0 ? (
              <View style={s.galleryCoverTag} {...decorativo}>
                <Text style={s.galleryCoverText}>{t('galeria.portada')}</Text>
              </View>
            ) : null}
            <Pressable
              style={s.galleryRemove}
              onPress={() => quitar(uri)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={t('galeria.quitar', { i: i + 1 })}
            >
              <X size={16} color="#FFFFFF" strokeWidth={2.5} />
            </Pressable>
          </View>
        ))}

        {restantes > 0 ? (
          <Pressable
            style={s.galleryAddTile}
            onPress={agregar}
            disabled={abriendo}
            accessibilityRole="button"
            accessibilityLabel={t('galeria.anadirA11y', { n: restantes })}
            accessibilityHint={t('galeria.hint')}
            accessibilityState={{ busy: abriendo }}
          >
            {abriendo ? (
              <ActivityIndicator color={c.secondary} />
            ) : (
              <ImagePlus size={22} color={c.secondary} />
            )}
            <Text style={s.galleryAddText}>{t('galeria.anadir')}</Text>
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text style={s.fieldError} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : (
        <Text style={s.fieldHint}>
          Vista previa: las imágenes todavía no se guardan en el servidor.
        </Text>
      )}
    </View>
  );
}
