import { useEffect, useState } from 'react';
import {
  View,
  Pressable,
  TextInput,
  ActivityIndicator,
  AccessibilityInfo,
  StyleSheet,
} from 'react-native';
import { Text } from '@stay/ui';
import {
  spacing,
  borderRadius,
  typography,
  createPlaceDetailStyles,
  type Palette,
} from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Star } from 'lucide-react-native';
import type { Calificacion, CantidadEstrellas } from '@stay/api';
import { useAuthStore } from '@stay/store';
import {
  useCalificar,
  usePermisoCalificar,
  type ObjetivoCalificacion,
} from '../hooks/useCalificar';
import { formatoFecha, t } from '@stay/i18n';

const MAX_COMENTARIO = 500;
const ESTRELLAS: CantidadEstrellas[] = [1, 2, 3, 4, 5];
const nombreEstrellas = (n: number): string =>
  [
    '',
    t('resenas.malo'),
    t('resenas.regular'),
    t('resenas.bueno'),
    t('resenas.muyBueno'),
    t('resenas.excelente'),
  ][n] ?? '';

const FECHA = () => formatoFecha({ day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

interface FormularioCalificacionProps {
  objetivo: ObjetivoCalificacion;
  /** Reseña previa del usuario (solo eventos: las de propiedades no se pueden leer). */
  existente?: Calificacion;
}

export function FormularioCalificacion({ objetivo, existente }: FormularioCalificacionProps) {
  const permiso = usePermisoCalificar(objetivo);
  const calificar = useCalificar(objetivo);
  const styles = useThemedStyles(createResenasStyles);
  const { palette } = useTheme();
  const c = palette.colors;
  const [estrellas, setEstrellas] = useState<CantidadEstrellas | 0>(existente?.cantidad_estrellas ?? 0);
  const [comentario, setComentario] = useState(existente?.comentario ?? '');
  const [publicada, setPublicada] = useState(false);

  useEffect(() => {
    if (existente) {
      setEstrellas(existente.cantidad_estrellas);
      setComentario(existente.comentario ?? '');
    }
  }, [existente]);

  if (permiso.comprobando) return null;
  if (!permiso.puede) {
    return (
      <View style={styles.aviso}>
        <Text style={styles.avisoTexto}>{permiso.motivo}</Text>
      </View>
    );
  }

  const enviar = () => {
    if (!estrellas || calificar.isPending) return;
    calificar.mutate(
      { estrellas, comentario, existente },
      {
        onSuccess: () => {
          setPublicada(true);
          if (!existente) {
            setEstrellas(0);
            setComentario('');
          }
          AccessibilityInfo.announceForAccessibility(existente ? t('resenas.actualizada') : t('resenas.publicada'));
        },
      },
    );
  };

  return (
    <View style={styles.card}>
      <Text style={styles.titulo} accessibilityRole="header">
        {existente ? t('resenas.editar') : t('resenas.deja')}
      </Text>

      <View style={styles.estrellas} accessibilityRole="radiogroup" accessibilityLabel="Calificación">
        {ESTRELLAS.map((n) => {
          const activa = n <= estrellas;
          return (
            <Pressable
              key={n}
              onPress={() => {
                setEstrellas(n);
                setPublicada(false);
              }}
              style={styles.estrella}
              accessibilityRole="radio"
              accessibilityState={{ checked: estrellas === n }}
              accessibilityLabel={n === 1 ? t('resenas.estrella', { nombre: nombreEstrellas(n) }) : t('resenas.estrellas', { n, nombre: nombreEstrellas(n) })}
            >
              <Star size={30} color={c.secondary} fill={activa ? c.secondary : 'transparent'} />
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.ayuda} importantForAccessibility="no" accessibilityElementsHidden>
        {estrellas ? nombreEstrellas(estrellas) : t('resenas.tocaEstrella')}
      </Text>

      <TextInput
        style={styles.comentario}
        value={comentario}
        onChangeText={(t) => {
          setComentario(t);
          setPublicada(false);
        }}
        placeholder={t('resenas.placeholder')}
        placeholderTextColor={c.text.tertiary}
        multiline
        maxLength={MAX_COMENTARIO}
        accessibilityLabel={t('resenas.comentarioA11y', { n: comentario.length, max: MAX_COMENTARIO })}
      />

      {calificar.isError ? (
        <Text style={styles.error} accessibilityRole="alert" accessibilityLiveRegion="polite">
          {calificar.error.message}
        </Text>
      ) : null}
      {publicada && !calificar.isError ? (
        <Text style={styles.exito} accessibilityLiveRegion="polite">
          {existente ? t('resenas.actualizada') : t('resenas.publicada')}
        </Text>
      ) : null}

      <Pressable
        style={[styles.boton, (!estrellas || calificar.isPending) && styles.botonInactivo]}
        onPress={enviar}
        disabled={!estrellas || calificar.isPending}
        accessibilityRole="button"
        accessibilityState={{ disabled: !estrellas || calificar.isPending, busy: calificar.isPending }}
        accessibilityHint={!estrellas ? t('resenas.eligePrimero') : undefined}
      >
        {calificar.isPending ? <ActivityIndicator color={c.text.secondary} /> : null}
        <Text style={styles.botonTexto}>{existente ? t('comun.guardarCambios') : t('resenas.publicar')}</Text>
      </Pressable>
    </View>
  );
}

interface ListaResenasProps {
  resenas: Calificacion[];
  vacio: string;
}

export function ListaResenas({ resenas, vacio }: ListaResenasProps) {
  const miId = useAuthStore((st) => st.usuario?.id_usuario);
  const placeDetailStyles = useThemedStyles(createPlaceDetailStyles);
  const { palette } = useTheme();
  if (resenas.length === 0) {
    return <Text style={placeDetailStyles.descriptionText}>{vacio}</Text>;
  }
  return (
    <View style={listStyles.lista}>
      {resenas.map((r) => {
        const autor = r.id_cliente === miId ? t('resenas.tu') : t('perfil.viajero');
        const fecha = r.fecha_publicacion ? FECHA().format(new Date(r.fecha_publicacion)) : '';
        return (
          <View
            key={r.id_calificacion}
            style={placeDetailStyles.infoRow}
            accessible
            accessibilityLabel={t('resenas.a11yItem', {
              autor,
              n: r.cantidad_estrellas,
              fecha: fecha ? `, ${fecha}` : '',
              comentario: r.comentario ?? t('resenas.sinComentario'),
            })}
          >
            <View style={placeDetailStyles.infoRowIcon}>
              <Star size={18} color={palette.colors.secondary} fill={palette.colors.secondary} />
            </View>
            <View style={placeDetailStyles.infoRowContent}>
              <Text style={placeDetailStyles.infoRowLabel}>
                {autor} · {r.cantidad_estrellas}/5{fecha ? ` · ${fecha}` : ''}
              </Text>
              <Text style={placeDetailStyles.infoRowValue}>{r.comentario ?? t('resenas.sinComentario')}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const listStyles = StyleSheet.create({
  lista: { gap: spacing.sm },
});

/**
 * Estilos del formulario y lista de reseñas, derivados de la paleta activa.
 * Antes usaban `colors` estáticos y literales `#ffffff10`/`#FDA4A4` (congelados
 * en oscuro); ahora responden al modo claro/oscuro.
 */
const createResenasStyles = (p: Palette) => {
  const c = p.colors;
  return StyleSheet.create({
    card: {
      marginTop: spacing.md,
      padding: spacing.lg,
      borderRadius: borderRadius.lg,
      backgroundColor: c.surfaceTint,
      gap: spacing.sm,
    },
    titulo: {
      color: c.text.primary,
      fontSize: typography.fontSize.md,
      fontWeight: typography.fontWeight.bold,
    },
    estrellas: {
      flexDirection: 'row',
      gap: spacing.xs,
    },
    estrella: {
      width: 44,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ayuda: {
      color: c.text.tertiary,
      fontSize: typography.fontSize.sm,
    },
    comentario: {
      minHeight: 90,
      borderRadius: borderRadius.md,
      padding: spacing.md,
      backgroundColor: c.surfaceTint,
      color: c.text.primary,
      fontSize: typography.fontSize.md,
      textAlignVertical: 'top',
    },
    error: {
      color: c.dangerSoft,
      fontSize: typography.fontSize.sm,
    },
    exito: {
      color: c.primary,
      fontSize: typography.fontSize.sm,
    },
    boton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      minHeight: 48,
      borderRadius: borderRadius.full,
      backgroundColor: c.secondary,
    },
    botonInactivo: {
      opacity: 0.5,
    },
    botonTexto: {
      color: c.text.secondary,
      fontWeight: typography.fontWeight.bold,
      fontSize: typography.fontSize.md,
    },
    aviso: {
      marginTop: spacing.md,
      padding: spacing.lg,
      borderRadius: borderRadius.lg,
      backgroundColor: c.surfaceTint,
    },
    avisoTexto: {
      color: c.text.tertiary,
      fontSize: typography.fontSize.sm,
    },
  });
};
