import { useEffect, useRef, useState } from 'react';
import { Modal, View, Pressable, ActivityIndicator, Platform } from 'react-native';
import { Text } from '@stay/ui';
import { Camera, Images, Trash2, X } from 'lucide-react-native';
import { useAvatarUpload, type Origen } from '../hooks/useAvatarUpload';
import { t } from '@stay/i18n';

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
  const { busy, tieneFoto, elegir, subir, eliminarFoto } = useAvatarUpload();

  // Origen pendiente de abrir. Mientras hay uno, la hoja se oculta: en iOS el
  // picker no se presenta si el Modal sigue visible (antes "Tomar foto" y
  // "Elegir de la galería" no hacían nada en iPhone).
  const [pendiente, setPendiente] = useState<Origen | null>(null);
  const abriendo = useRef(false);

  const abrirPicker = async (origen: Origen) => {
    if (abriendo.current) return;
    abriendo.current = true;
    const asset = await elegir(origen);
    if (!asset) {
      onClose();
      setPendiente(null);
      abriendo.current = false;
      return;
    }
    // La hoja vuelve a mostrarse con "Procesando tu foto…" durante la subida.
    setPendiente(null);
    await subir(asset);
    abriendo.current = false;
    onClose();
  };

  // En Android no hay onDismiss: se abre el picker en cuanto la hoja se oculta.
  useEffect(() => {
    if (pendiente && Platform.OS !== 'ios') void abrirPicker(pendiente);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendiente]);

  const eliminar = async () => {
    await eliminarFoto();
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
      visible={visible && !pendiente}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onDismiss={() => {
        if (pendiente) void abrirPicker(pendiente);
      }}
    >
      <Pressable
        style={{ flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' }}
        onPress={busy ? undefined : onClose}
        // Sin esto iOS agrupa toda la hoja en un solo elemento accesible y
        // VoiceOver no puede elegir cada opción por separado.
        accessible={false}
      >
        {/* Evita que el toque dentro de la hoja cierre el modal. */}
        <Pressable style={sheet} onPress={() => {}} accessible={false}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 4,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>
              {t('comun.fotoPerfil')}
            </Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel="Cerrar">
              <X size={22} color={colors.textMuted} />
            </Pressable>
          </View>

          {busy ? (
            <View style={{ paddingVertical: 28, alignItems: 'center', gap: 10 }}>
              <ActivityIndicator color={colors.text} />
              <Text style={{ color: colors.textMuted, fontSize: 14 }}>
                {t('avatar.procesando')}
              </Text>
            </View>
          ) : (
            <>
              <Pressable
                style={row}
                onPress={() => setPendiente('camara')}
                accessibilityRole="button"
                accessibilityLabel={t('avatar.tomar')}
              >
                <Camera size={22} color={colors.textMuted} />
                <Text style={rowText}>{t('avatar.tomar')}</Text>
              </Pressable>

              <Pressable
                style={row}
                onPress={() => setPendiente('galeria')}
                accessibilityRole="button"
                accessibilityLabel={t('avatar.galeria')}
              >
                <Images size={22} color={colors.textMuted} />
                <Text style={rowText}>{t('avatar.galeria')}</Text>
              </Pressable>

              {tieneFoto && (
                <Pressable
                  style={row}
                  onPress={eliminar}
                  accessibilityRole="button"
                  accessibilityLabel={t('avatar.eliminar')}
                >
                  <Trash2 size={22} color={colors.danger} />
                  <Text style={[rowText, { color: colors.danger }]}>
                    {t('avatar.eliminar')}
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
