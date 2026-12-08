import { Modal, View, ActivityIndicator } from 'react-native';
import { Text } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';

/**
 * Capa de carga a pantalla completa para crear, editar o eliminar.
 * Estas operaciones tardan unos segundos y, con solo el spinner del botón,
 * el propietario no sabía si la app seguía trabajando. Además bloquea toques
 * repetidos mientras dura la operación.
 */
export function CargandoOverlay({ visible, mensaje }: { visible: boolean; mensaje: string }) {
  const s = useThemedStyles(createOwnerStyles);
  const { palette } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={s.modalOverlay}>
        <View
          style={[s.modalCard, { alignItems: 'center', gap: 14, paddingVertical: 28 }]}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={mensaje}
          accessibilityLiveRegion="polite"
        >
          <ActivityIndicator size="large" color={palette.ownerColors.secondary} />
          <Text style={s.modalText}>{mensaje}</Text>
        </View>
      </View>
    </Modal>
  );
}
