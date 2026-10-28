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
import { colors, spacing, borderRadius, typography, placeDetailStyles } from '@stay/styles';
import { Star } from 'lucide-react-native';
import type { Calificacion, CantidadEstrellas } from '@stay/api';
import { useAuthStore } from '@stay/store';
import {
  useCalificar,
  usePermisoCalificar,
  type ObjetivoCalificacion,
} from '../hooks/useCalificar';

const MAX_COMENTARIO = 500;
const ESTRELLAS: CantidadEstrellas[] = [1, 2, 3, 4, 5];
const NOMBRES = ['', 'Malo', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'];

const FECHA = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

interface FormularioCalificacionProps {
  objetivo: ObjetivoCalificacion;
  /** Reseña previa del usuario (solo eventos: las de propiedades no se pueden leer). */
  existente?: Calificacion;
}

export function FormularioCalificacion({ objetivo, existente }: FormularioCalificacionProps) {
  const permiso = usePermisoCalificar(objetivo);
  const calificar = useCalificar(objetivo);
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
          AccessibilityInfo.announceForAccessibility(existente ? 'Reseña actualizada.' : 'Reseña publicada. ¡Gracias!');
        },
      },
    );
  };

  return (
    <View style={styles.card}>
      <Text style={styles.titulo} accessibilityRole="header">
        {existente ? 'Edita tu reseña' : 'Deja tu reseña'}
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
              accessibilityLabel={`${n} ${n === 1 ? 'estrella' : 'estrellas'}, ${NOMBRES[n]}`}
            >
              <Star size={30} color={colors.secondary} fill={activa ? colors.secondary : 'transparent'} />
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.ayuda} importantForAccessibility="no" accessibilityElementsHidden>
        {estrellas ? NOMBRES[estrellas] : 'Toca una estrella para calificar'}
      </Text>

      <TextInput
        style={styles.comentario}
        value={comentario}
        onChangeText={(t) => {
          setComentario(t);
          setPublicada(false);
        }}
        placeholder="Cuéntale a otros viajeros tu experiencia (opcional)"
        placeholderTextColor={colors.text.tertiary}
        multiline
        maxLength={MAX_COMENTARIO}
        accessibilityLabel={`Comentario, opcional, ${comentario.length} de ${MAX_COMENTARIO} caracteres`}
      />

      {calificar.isError ? (
        <Text style={styles.error} accessibilityRole="alert" accessibilityLiveRegion="polite">
          {calificar.error.message}
        </Text>
      ) : null}
      {publicada && !calificar.isError ? (
        <Text style={styles.exito} accessibilityLiveRegion="polite">
          {existente ? 'Reseña actualizada.' : 'Reseña publicada. ¡Gracias!'}
        </Text>
      ) : null}

      <Pressable
        style={[styles.boton, (!estrellas || calificar.isPending) && styles.botonInactivo]}
        onPress={enviar}
        disabled={!estrellas || calificar.isPending}
        accessibilityRole="button"
        accessibilityState={{ disabled: !estrellas || calificar.isPending, busy: calificar.isPending }}
        accessibilityHint={!estrellas ? 'Elige primero una calificación de 1 a 5 estrellas.' : undefined}
      >
        {calificar.isPending ? <ActivityIndicator color={colors.text.secondary} /> : null}
        <Text style={styles.botonTexto}>{existente ? 'Guardar cambios' : 'Publicar reseña'}</Text>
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
  if (resenas.length === 0) {
    return <Text style={placeDetailStyles.descriptionText}>{vacio}</Text>;
  }
  return (
    <View style={{ gap: spacing.sm }}>
      {resenas.map((r) => {
        const autor = r.id_cliente === miId ? 'Tú' : 'Viajero';
        const fecha = r.fecha_publicacion ? FECHA.format(new Date(r.fecha_publicacion)) : '';
        return (
          <View
            key={r.id_calificacion}
            style={placeDetailStyles.infoRow}
            accessible
            accessibilityLabel={`${autor}, ${r.cantidad_estrellas} de 5 estrellas${fecha ? `, ${fecha}` : ''}. ${r.comentario ?? 'Sin comentario.'}`}
          >
            <View style={placeDetailStyles.infoRowIcon}>
              <Star size={18} color={colors.secondary} fill={colors.secondary} />
            </View>
            <View style={placeDetailStyles.infoRowContent}>
              <Text style={placeDetailStyles.infoRowLabel}>
                {autor} · {r.cantidad_estrellas}/5{fecha ? ` · ${fecha}` : ''}
              </Text>
              <Text style={placeDetailStyles.infoRowValue}>{r.comentario ?? 'Sin comentario.'}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: '#ffffff10',
    gap: spacing.sm,
  },
  titulo: {
    color: colors.text.primary,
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
    color: colors.text.tertiary,
    fontSize: typography.fontSize.sm,
  },
  comentario: {
    minHeight: 90,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    backgroundColor: '#ffffff10',
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    textAlignVertical: 'top',
  },
  error: {
    color: '#FDA4A4',
    fontSize: typography.fontSize.sm,
  },
  exito: {
    color: colors.tertiary,
    fontSize: typography.fontSize.sm,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.secondary,
  },
  botonInactivo: {
    opacity: 0.5,
  },
  botonTexto: {
    color: colors.text.secondary,
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.md,
  },
  aviso: {
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: '#ffffff10',
  },
  avisoTexto: {
    color: colors.text.tertiary,
    fontSize: typography.fontSize.sm,
  },
});
