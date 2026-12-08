import { View, StyleSheet } from 'react-native';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Star } from 'lucide-react-native';
import type { Calificacion } from '@stay/api';
import { formatoFecha, t } from '@stay/i18n';

export interface ResenaRecibida extends Calificacion {
  /** Nombre del lugar reseñado; se muestra cuando se listan varios lugares. */
  lugar?: string;
}

const FECHA = () => formatoFecha({ day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function iniciales(nombre: string): string {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
}

/**
 * Reseñas que los viajeros dejaron en las propiedades del propietario: las
 * mismas que ven los turistas en la ficha del lugar.
 */
export function ResenasRecibidas({ resenas }: { resenas: ResenaRecibida[] }) {
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  return (
    <View style={local.lista}>
      {resenas.map((r) => {
        const autor = r.autor || t('perfil.viajero');
        const fecha = r.fecha_publicacion ? FECHA().format(new Date(r.fecha_publicacion)) : '';
        const meta = [r.lugar, fecha].filter(Boolean).join(' · ');
        return (
          <View
            key={r.id_calificacion}
            style={s.reviewCard}
            accessible
            accessibilityLabel={t('resenas.a11yItem', {
              autor,
              n: r.cantidad_estrellas,
              fecha: meta ? `, ${meta}` : '',
              comentario: r.comentario ?? t('resenas.sinComentario'),
            })}
          >
            <View style={s.reviewHeader}>
              <View style={s.reviewUser}>
                <View style={s.reviewAvatar}>
                  <Text style={s.reviewAvatarText}>{iniciales(autor)}</Text>
                </View>
                <View>
                  <Text style={s.reviewName}>{autor}</Text>
                  {meta ? <Text style={s.reviewMeta}>{meta}</Text> : null}
                </View>
              </View>
              <View style={local.estrellas}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={14}
                    color={c.secondary}
                    fill={n <= r.cantidad_estrellas ? c.secondary : 'transparent'}
                  />
                ))}
              </View>
            </View>
            <Text style={s.reviewQuote}>{r.comentario ?? t('resenas.sinComentario')}</Text>
          </View>
        );
      })}
    </View>
  );
}

const local = StyleSheet.create({
  lista: { gap: 12 },
  estrellas: { flexDirection: 'row', gap: 2 },
});
