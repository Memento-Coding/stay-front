import { useState } from 'react';
import { Modal, View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check, RotateCcw, X } from 'lucide-react-native';
import { Text } from '@stay/ui';
import { type Palette } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SelectorGustos } from './SelectorGustos';
import { MIN_GUSTOS } from '../utils/preferencias/gustos';
import { t } from '@stay/i18n';

type Props = {
  onClose: () => void;
  /** Gustos del plan que se está viendo: llegan marcados. */
  iniciales: string[];
  /** Gustos guardados en el perfil, para saber si hay algo que guardar. */
  guardados: string[];
  onConfirmar: (gustos: string[], guardar: boolean) => void;
};

/**
 * Ventana de «Ver otro plan». Cambiar los gustos es opcional: con los mismos, el
 * plan trae lugares nuevos. Se monta al abrirse, así arranca siempre con los
 * gustos vigentes.
 */
export function OtroPlanModal({ onClose, iniciales, guardados, onConfirmar }: Props) {
  const s = useThemedStyles(crearEstilos);
  const { palette } = useTheme();
  const colors = palette.colors;
  const insets = useSafeAreaInsets();
  const [seleccion, setSeleccion] = useState(iniciales);
  const [guardar, setGuardar] = useState(false);

  const faltan = MIN_GUSTOS - seleccion.length;
  const distintos =
    seleccion.length !== guardados.length || seleccion.some((g) => !guardados.includes(g));

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      {/* accessible={false}: si no, iOS agrupa toda la hoja en un solo elemento. */}
      <Pressable style={s.fondo} onPress={onClose} accessible={false}>
        <Pressable
          style={[s.hoja, { paddingBottom: insets.bottom + 16 }]}
          onPress={() => {}}
          accessible={false}
        >
          <View style={s.cabecera}>
            <Text style={s.titulo} accessibilityRole="header">
              {t('otroPlan.titulo')}
            </Text>
            <Pressable
              onPress={onClose}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={t('otroPlan.cerrar')}
            >
              <X size={22} color={colors.text.tertiary} />
            </Pressable>
          </View>
          <Text style={s.texto}>{t('otroPlan.texto')}</Text>

          <ScrollView style={s.lista} showsVerticalScrollIndicator={false}>
            <SelectorGustos seleccion={seleccion} onChange={setSeleccion} />
          </ScrollView>

          {faltan > 0 ? (
            <Text style={s.aviso} accessibilityLiveRegion="polite">
              {t('prefs.minimo', { min: MIN_GUSTOS })}
            </Text>
          ) : distintos ? (
            <Pressable
              style={s.guardar}
              onPress={() => setGuardar((v) => !v)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: guardar }}
            >
              <View style={[s.casilla, guardar && s.casillaActiva]}>
                {guardar ? <Check size={14} color={colors.text.secondary} strokeWidth={3} /> : null}
              </View>
              <Text style={s.guardarTexto}>{t('otroPlan.guardar')}</Text>
            </Pressable>
          ) : null}

          <Pressable
            testID="otro-plan-crear"
            style={[s.boton, faltan > 0 && s.botonInactivo]}
            disabled={faltan > 0}
            onPress={() => onConfirmar(seleccion, distintos && guardar)}
            accessibilityRole="button"
            accessibilityState={{ disabled: faltan > 0 }}
          >
            <RotateCcw size={18} color={colors.text.secondary} />
            <Text style={s.botonTexto}>{t('otroPlan.crear')}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const crearEstilos = (p: Palette) => {
  const c = p.colors;
  return StyleSheet.create({
    fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    hoja: {
      maxHeight: '85%',
      backgroundColor: c.background,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      paddingHorizontal: 20,
      paddingTop: 20,
      gap: 14,
    },
    cabecera: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    titulo: { color: c.text.primary, fontSize: 20, fontWeight: '800' },
    texto: { color: c.text.tertiary, fontSize: 14, lineHeight: 20 },
    lista: { flexGrow: 0, flexShrink: 1 },
    aviso: { color: c.warning, fontSize: 13 },
    guardar: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
    casilla: {
      width: 24,
      height: 24,
      borderRadius: 8,
      borderWidth: 1.5,
      borderColor: c.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    casillaActiva: { backgroundColor: c.primary },
    guardarTexto: { color: c.text.primary, fontSize: 14, fontWeight: '600', flex: 1 },
    boton: {
      minHeight: 54,
      borderRadius: 18,
      backgroundColor: c.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    botonInactivo: { opacity: 0.45 },
    botonTexto: { color: c.text.secondary, fontSize: 16, fontWeight: '800' },
  });
};
