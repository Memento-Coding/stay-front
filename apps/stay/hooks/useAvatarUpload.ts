import { useState, useCallback } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  subirAvatar,
  actualizarUsuario,
  getCognitoSub,
  ApiError,
} from '@stay/auth';
import { useAuthStore } from '@stay/store';
import { t } from '@stay/i18n';

/** Tamaño máximo del avatar (5 MB), validado en cliente antes de subir. */
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

export type Origen = 'camara' | 'galeria';

/** Deriva el Content-Type de la imagen elegida (jpeg/png). */
function resolverContentType(
  mimeType: string | null | undefined,
  uri: string,
): string | null {
  if (mimeType === 'image/jpeg' || mimeType === 'image/png') return mimeType;
  const lower = uri.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  // Fallback razonable: la mayoría de cámaras/galerías entregan jpeg.
  return 'image/jpeg';
}

/** En web obtiene un Blob fiable a partir del uri del picker. */
async function resolverWebFile(uri: string): Promise<Blob | undefined> {
  try {
    const r = await fetch(uri);
    return await r.blob();
  } catch {
    return undefined;
  }
}

/**
 * Encapsula el flujo completo de gestión de la foto de perfil:
 *   - Pide permisos de cámara/galería ON-DEMAND (al usarlos, no al abrir la app).
 *   - Abre el picker, valida tamaño (<=5 MB) y formato (jpeg/png).
 *   - Sube la imagen a S3, guarda la key vía PUT /usuarios/{id} y sincroniza
 *     el authStore (setFotoPerfil) para reflejar el cambio en toda la app.
 *   - Permite eliminar la foto (foto_perfil: null -> vuelve a iniciales).
 *
 * El estado `busy` cubre toda la operación (subida + actualización).
 */
export function useAvatarUpload() {
  const usuario = useAuthStore((s) => s.usuario);
  const tokens = useAuthStore((s) => s.tokens);
  const setFotoPerfil = useAuthStore((s) => s.setFotoPerfil);
  const [busy, setBusy] = useState(false);

  const cognitoSub = getCognitoSub(tokens);

  /** Solicita el permiso correspondiente; devuelve true si quedó concedido. */
  const asegurarPermiso = useCallback(async (origen: Origen): Promise<boolean> => {
    if (Platform.OS === 'web') return true;
    const req =
      origen === 'camara'
        ? ImagePicker.requestCameraPermissionsAsync
        : ImagePicker.requestMediaLibraryPermissionsAsync;
    const { granted, canAskAgain } = await req();
    if (granted) return true;

    Alert.alert(
      origen === 'camara' ? t('avatar.permisoCamara') : t('avatar.permisoGaleria'),
      canAskAgain
        ? t('avatar.necesitamos')
        : t('avatar.habilita'),
      canAskAgain
        ? [{ text: t('comun.entendido') }]
        : [
            { text: t('comun.cancelar'), style: 'cancel' },
            { text: t('avatar.abrirAjustes'), onPress: () => Linking.openSettings() },
          ],
    );
    return false;
  }, []);

  /**
   * Abre la cámara o la galería y valida la imagen. Devuelve el asset listo
   * para subir, o null si se canceló o no pasó la validación (ya avisada).
   * Está separado de `subir` para que la hoja de opciones pueda cerrarse
   * antes de abrir el picker: en iOS no se puede presentar el picker encima
   * de un Modal de React Native que sigue visible.
   */
  const elegir = useCallback(
    async (origen: Origen): Promise<ImagePicker.ImagePickerAsset | null> => {
      if (!usuario?.id_usuario || busy) return null;
      try {
        const ok = await asegurarPermiso(origen);
        if (!ok) return null;

        const opciones: ImagePicker.ImagePickerOptions = {
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        };
        const res =
          origen === 'camara'
            ? await ImagePicker.launchCameraAsync(opciones)
            : await ImagePicker.launchImageLibraryAsync(opciones);

        if (res.canceled || !res.assets?.[0]) return null;
        const asset = res.assets[0];

        if (asset.fileSize != null && asset.fileSize > MAX_AVATAR_BYTES) {
          Alert.alert(t('avatar.muyGrande'), t('avatar.max5'));
          return null;
        }
        if (!resolverContentType(asset.mimeType, asset.uri)) {
          Alert.alert(t('avatar.formato'), t('avatar.jpgPng'));
          return null;
        }
        return asset;
      } catch {
        Alert.alert(t('comun.error'), t('avatar.errAbrir'));
        return null;
      }
    },
    [usuario?.id_usuario, busy, asegurarPermiso],
  );

  /** Sube la imagen elegida y la guarda como foto de perfil. */
  const subir = useCallback(
    async (asset: ImagePicker.ImagePickerAsset) => {
      if (!usuario?.id_usuario) return;
      const contentType = resolverContentType(asset.mimeType, asset.uri) ?? 'image/jpeg';
      try {
        setBusy(true);
        const webFile =
          Platform.OS === 'web' ? await resolverWebFile(asset.uri) : undefined;

        // 1) Subir a S3 -> key. 2) Guardar key en el usuario -> URL firmada.
        const key = await subirAvatar(asset.uri, contentType, cognitoSub, webFile);
        const actualizado = await actualizarUsuario(usuario.id_usuario, {
          foto_perfil: key,
        });

        // 3) Sincronizar el store con la URL lista para pintar.
        setFotoPerfil(actualizado.foto_perfil ?? null);
      } catch (err) {
        const msg =
          err instanceof ApiError
            ? err.message
            : t('avatar.errActualizar');
        Alert.alert(t('comun.error'), msg);
      } finally {
        setBusy(false);
      }
    },
    [usuario?.id_usuario, cognitoSub, setFotoPerfil],
  );

  /** Elimina la foto personalizada; el avatar vuelve a las iniciales. */
  const eliminar = useCallback(async () => {
    if (!usuario?.id_usuario || busy) return;
    try {
      setBusy(true);
      await actualizarUsuario(usuario.id_usuario, { foto_perfil: null });
      setFotoPerfil(null);
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : t('avatar.errEliminar');
      Alert.alert(t('comun.error'), msg);
    } finally {
      setBusy(false);
    }
  }, [usuario?.id_usuario, busy, setFotoPerfil]);

  return {
    busy,
    /** true si el usuario tiene una foto actualmente. */
    tieneFoto: Boolean(usuario?.foto_perfil),
    elegir,
    subir,
    eliminarFoto: eliminar,
  };
}
