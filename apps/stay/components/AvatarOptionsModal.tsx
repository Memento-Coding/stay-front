import { Modal, View, Pressable, ActivityIndicator } from 'react-native';
import { Text } from '@stay/ui';
import { Camera, Images, Trash2, X } from 'lucide-react-native';
import { useAvatarUpload } from '../hooks/useAvatarUpload';

type ModalColors = {
  /** Fondo de la hoja del modal. */
  surface: string;
  /** Texto principal. */
  text: string;
  /** Texto secundario / iconos. */
  textMuted: string;
  /** Fondo de cada fila de opción. */
  rowBg: string;
  /** Color de acento para la acción destructiva (eliminar). */
  danger: string;
  /** Overlay translúcido detrás de la hoja. */
  overlay: string;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  colors: ModalColors;
};

/**
 * Hoja de opciones para gestionar la foto de perfil. Se abre al tocar el
 * avatar. Reutiliza `useAvatarUpload` para la lógica (permisos, subida,
 * actualización y sincronización con el store). Es neutro respecto al tema:
 * recibe los colores por props, así sirve a usuario y propietario.
 */
export function AvatarOptionsModal({ visible, onClose, colors }: Props) {
  const { busy, tieneFoto, tomarFoto, elegirDeGaleria, eliminarFoto } =
    useAvatarUpload();

  // Ejecuta la acción y cierra la hoja al terminar.
  const run = async (fn: () => Promise<void> | void) => {
    await fn();
    onClose();
  };

  const sheet = {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 32,
    gap: 10,
  } as const;
  const row = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.rowBg,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
  } as const;
  const rowText = { fontSize: 16, fontWeight: '600', color: colors.text } as const;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable
        style={{ flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' }}
        onPress={busy ? undefined : onClose}
      >
        {/* Evita que el toque dentro de la hoja cierre el modal. */}
        <Pressable style={sheet} onPress={() => {}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 4,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>
              Foto de perfil
            </Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Cerrar">
              <X size={22} color={colors.textMuted} />
            </Pressable>
          </View>

          {busy ? (
            <View style={{ paddingVertical: 28, alignItems: 'center', gap: 10 }}>
              <ActivityIndicator color={colors.text} />
              <Text style={{ color: colors.textMuted, fontSize: 14 }}>
                Procesando tu foto…
              </Text>
            </View>
          ) : (
            <>
              <Pressable style={row} onPress={() => run(tomarFoto)}>
                <Camera size={22} color={colors.textMuted} />
                <Text style={rowText}>Tomar foto</Text>
              </Pressable>

              <Pressable style={row} onPress={() => run(elegirDeGaleria)}>
                <Images size={22} color={colors.textMuted} />
                <Text style={rowText}>Elegir de la galería</Text>
              </Pressable>

              {tieneFoto && (
                <Pressable style={row} onPress={() => run(eliminarFoto)}>
                  <Trash2 size={22} color={colors.danger} />
                  <Text style={[rowText, { color: colors.danger }]}>
                    Eliminar foto
                  </Text>
                </Pressable>
              )}
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
