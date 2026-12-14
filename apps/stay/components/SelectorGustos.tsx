import { View, Pressable, StyleSheet } from 'react-native';
import { Check } from 'lucide-react-native';
import { Text } from '@stay/ui';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { GUSTOS } from '../utils/preferencias/gustos';
import { MAX_PREFERENCIAS } from '../utils/preferencias/api';
import { t } from '@stay/i18n';

type Props = {
  /** Nombres de gusto seleccionados. */
  seleccion: string[];
  onChange: (seleccion: string[]) => void;
};

/** Los 12 gustos como chips. Lo usan la ventana de «Ver otro plan» y /preferencias. */
export function SelectorGustos({ seleccion, onChange }: Props) {
  const s = useThemedStyles(crearEstilos);
  const { palette } = useTheme();
  const enLimite = seleccion.length >= MAX_PREFERENCIAS;

  const alternar = (nombre: string) => {
    if (seleccion.includes(nombre)) onChange(seleccion.filter((g) => g !== nombre));
    else if (!enLimite) onChange([...seleccion, nombre]);
  };

  return (
    <View style={s.grid}>
      {GUSTOS.map((g) => {
        const selected = seleccion.includes(g.nombre);
        const disabled = !selected && enLimite;
        return (
          <Pressable
            key={g.slug}
            testID={`pref-${g.slug}`}
            onPress={() => alternar(g.nombre)}
            disabled={disabled}
            style={[s.chip, selected && s.chipActivo, disabled && s.chipInactivo]}
            accessibilityRole="checkbox"
            accessibilityLabel={t(g.etiqueta)}
            accessibilityState={{ checked: selected, disabled }}
          >
            <Text style={s.emoji}>{g.emoji}</Text>
            <Text style={[s.texto, selected && s.textoActivo]}>{t(g.etiqueta)}</Text>
            {selected ? <Check size={14} color={palette.colors.primary} strokeWidth={3} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const crearEstilos = (p: Palette) => {
  const c = p.colors;
  return StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      minHeight: 44,
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: c.borderTint,
      backgroundColor: c.surface,
    },
    chipActivo: { backgroundColor: c.surfaceTintActive, borderColor: c.primary },
    chipInactivo: { opacity: 0.4 },
    emoji: { fontSize: 16 },
    texto: { color: c.text.primary, fontSize: 14, fontWeight: '600', flexShrink: 1 },
    textoActivo: { color: c.primary, fontWeight: '700' },
  });
};
