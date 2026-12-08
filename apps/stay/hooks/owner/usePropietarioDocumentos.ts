import { useState } from 'react';
import { Alert } from 'react-native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  obtenerPropietario,
  actualizarDocumentosPropietario,
  useUploadDocumentoMutation,
  type TipoDocumento,
} from '@stay/auth';
import { useAuthStore } from '@stay/store';
import { t } from '@stay/i18n';
import { pickDocumento } from '../../utils/owner/documentos';

/**
 * Estado real de los documentos del propietario (NIT y cédula) y la acción
 * para subir o reemplazar cada uno desde el perfil.
 *
 * Flujo de `subir`: selector → URL prefirmada y PUT a S3 → PUT /propietarios/{id}
 * con la key → se vuelve a pedir el estado.
 */
export function usePropietarioDocumentos() {
  const idUsuario = useAuthStore((st) => (st.userData ?? st.usuario)?.id_usuario);
  const queryClient = useQueryClient();
  const upload = useUploadDocumentoMutation();
  const [subiendo, setSubiendo] = useState<TipoDocumento | null>(null);

  const query = useQuery({
    queryKey: ['propietario', idUsuario],
    queryFn: () => obtenerPropietario(idUsuario as string),
    enabled: !!idUsuario,
  });

  const tieneNit = !!query.data?.foto_nit;
  const tieneCedula = !!query.data?.foto_cedula;

  const subir = async (tipo: TipoDocumento) => {
    if (!idUsuario || subiendo) return;
    let archivo;
    try {
      archivo = await pickDocumento(tipo);
    } catch (e) {
      Alert.alert(t('docs.errTitulo'), e instanceof Error ? e.message : t('verif.errSelector'));
      return;
    }
    if (!archivo) return; // canceló el selector

    setSubiendo(tipo);
    try {
      const { key } = await upload.mutateAsync({
        tipo,
        uri: archivo.uri,
        contentType: archivo.contentType,
        filename: archivo.filename,
        webFile: archivo.webFile,
      });
      const actualizado = await actualizarDocumentosPropietario(
        idUsuario,
        tipo === 'nit' ? { foto_nit: key } : { foto_cedula: key },
      );
      queryClient.setQueryData(['propietario', idUsuario], actualizado);
      Alert.alert(t('docs.listoTitulo'), t('docs.listo'));
    } catch (e) {
      Alert.alert(t('docs.errTitulo'), e instanceof Error ? e.message : t('docs.errGuardar'));
    } finally {
      setSubiendo(null);
    }
  };

  return {
    cargando: query.isLoading,
    error: query.isError,
    tieneNit,
    tieneCedula,
    completos: (tieneNit ? 1 : 0) + (tieneCedula ? 1 : 0),
    subiendo,
    subir,
    reintentar: query.refetch,
  };
}
