// Selección de documentos del propietario (NIT y cédula). Lo usan la
// verificación del onboarding y el perfil del propietario.
import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import type { TipoDocumento } from '@stay/auth';
import { t } from '@stay/i18n';

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB (chequeo de UX; S3 es la autoridad).

/** Tipos de contenido permitidos por campo. */
export const ALLOWED: Record<TipoDocumento, string[]> = {
  nit: ['application/pdf', 'image/jpeg', 'image/png'],
  cedula: ['image/jpeg', 'image/png'],
};

/** Deriva el Content-Type a partir del mimeType o, en su defecto, la extensión. */
export function resolverContentType(
  mimeType: string | undefined | null,
  uriOrName: string,
): string | null {
  if (mimeType && mimeType !== 'application/octet-stream') return mimeType;
  const lower = uriOrName.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  return null;
}

export type ArchivoElegido = {
  uri: string;
  contentType: string;
  filename?: string;
  size?: number;
  webFile?: Blob;
};

/** Selector de NIT: PDF o imagen (expo-document-picker). */
export async function pickNit(): Promise<ArchivoElegido | null> {
  const res = await DocumentPicker.getDocumentAsync({
    type: ['application/pdf', 'image/*'],
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (res.canceled || !res.assets?.[0]) return null;
  const asset = res.assets[0];
  const contentType = resolverContentType(asset.mimeType, asset.name || asset.uri);
  if (!contentType || !ALLOWED.nit.includes(contentType)) {
    throw new Error(t('verif.formatoPdf'));
  }
  if (asset.size != null && asset.size > MAX_SIZE) {
    throw new Error(t('verif.max10'));
  }
  const webFile =
    Platform.OS === 'web' ? await resolverWebFile(asset.file, asset.uri) : undefined;
  return { uri: asset.uri, contentType, filename: asset.name, size: asset.size, webFile };
}

/** Selector de cédula: solo imágenes (expo-image-picker, galería). */
export async function pickCedula(): Promise<ArchivoElegido | null> {
  const res = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: false,
    quality: 1,
  });
  if (res.canceled || !res.assets?.[0]) return null;
  const asset = res.assets[0];
  const nombre = asset.fileName ?? asset.uri;
  const contentType = resolverContentType(asset.mimeType, nombre);
  if (!contentType || !ALLOWED.cedula.includes(contentType)) {
    throw new Error(t('verif.formatoJpg'));
  }
  if (asset.fileSize != null && asset.fileSize > MAX_SIZE) {
    throw new Error(t('verif.max10'));
  }
  const webFile =
    Platform.OS === 'web' ? await resolverWebFile(undefined, asset.uri) : undefined;
  return {
    uri: asset.uri,
    contentType,
    filename: asset.fileName ?? undefined,
    size: asset.fileSize,
    webFile,
  };
}

/** En web obtiene un Blob fiable (del File del picker o del uri blob/data). */
async function resolverWebFile(
  file: Blob | undefined,
  uri: string,
): Promise<Blob | undefined> {
  if (file) return file;
  try {
    const r = await fetch(uri);
    return await r.blob();
  } catch {
    return undefined;
  }
}

/** Selector según el tipo de documento. */
export function pickDocumento(tipo: TipoDocumento): Promise<ArchivoElegido | null> {
  return tipo === 'nit' ? pickNit() : pickCedula();
}
