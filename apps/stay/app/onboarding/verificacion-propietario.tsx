import { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { Text } from '@stay/ui';
import {
  createOnboardingRolStyles,
  type OnboardingRolStyles,
  type OwnerColors,
} from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FileText,
  IdCard,
  Info,
  Lock,
  Plus,
  Check,
  Clock,
  User,
  File as FileIcon,
} from 'lucide-react-native';
import { useAuthStore } from '@stay/store';
import {
  useAsignarRolMutation,
  useUploadDocumentoMutation,
  type TipoDocumento,
} from '@stay/auth';
import { homeRouteForUser } from '../../utils/auth/redirectByRole';

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB (chequeo de UX; S3 es la autoridad).

/** Tipos de contenido permitidos por campo. */
const ALLOWED: Record<TipoDocumento, string[]> = {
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

type ArchivoElegido = {
  uri: string;
  contentType: string;
  filename?: string;
  size?: number;
  webFile?: Blob;
};

export default function VerificacionPropietarioScreen() {
  const router = useRouter();
  const s = useThemedStyles(createOnboardingRolStyles);
  const { palette } = useTheme();
  const c = palette.ownerColors;
  const usuario = useAuthStore((st) => st.usuario);
  const hydrated = useAuthStore((st) => st.hydrated);
  const isAuthenticated = useAuthStore((st) => st.isAuthenticated);

  const [nitKey, setNitKey] = useState<string | null>(null);
  const [cedulaKey, setCedulaKey] = useState<string | null>(null);
  const uploadNit = useUploadDocumentoMutation();
  const uploadCedula = useUploadDocumentoMutation();
  const asignarRol = useAsignarRolMutation();

  useEffect(() => {
    if (!hydrated) return;
    // Sin sesión → volver al login
    if (!isAuthenticated) {
      router.replace('/auth/login');
      return;
    }
    // Ya tiene rol → continuar según el rol asignado
    if (usuario?.rol != null) {
      router.replace(homeRouteForUser(usuario) as never);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, isAuthenticated, usuario?.rol]);

  if (!hydrated || !isAuthenticated) {
    return (
      <SafeAreaView style={s.centerBox}>
        <ActivityIndicator color={c.secondary} />
        <Text style={s.stateText}>Preparando tu experiencia...</Text>
      </SafeAreaView>
    );
  }

  const subiendo = uploadNit.isPending || uploadCedula.isPending;
  const finalizando = asignarRol.isPending;
  // "Finalizar y continuar" exige los dos documentos; sin ellos solo se puede
  // avanzar con "Completar más tarde" (antes ambos botones hacían lo mismo).
  const documentosCompletos = nitKey != null && cedulaKey != null;
  const puedeFinalizar = documentosCompletos && !subiendo && !finalizando;

  const finalizar = () => {
    if (subiendo || finalizando) return;
    asignarRol.mutate(
      {
        rol: 'Propietario',
        ...(nitKey ? { foto_nit: nitKey } : {}),
        ...(cedulaKey ? { foto_cedula: cedulaKey } : {}),
      },
      { onSuccess: () => router.replace('/(owner)/(tabs)/dashboard') },
    );
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.topBar}>
          <View style={s.brandRow}>
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : null)}
              hitSlop={10}
            >
              <ArrowLeft size={22} color={c.onSurface} />
            </Pressable>
            <Text style={s.brand}>Stay</Text>
            <Text style={s.brandMuted}>· Configuración inicial</Text>
          </View>
          <View style={s.avatar}>
            <User size={18} color={c.onPrimary} />
          </View>
        </View>

        {/* Stepper */}
        <View style={s.stepRow}>
          <View style={s.stepPill}>
            <View style={s.stepDot} />
            <Text style={s.stepText}>Paso 2 de 2 · Verificación</Text>
          </View>
          <Text style={s.stepMeta}>100% completado</Text>
        </View>
        <View style={s.segments}>
          <View style={[s.segment, s.segmentActive]} />
          <View style={[s.segment, s.segmentCurrent]} />
        </View>

        {/* Badge pill */}
        <View style={s.badgePill}>
          <ShieldCheck size={14} color={c.secondary} />
          <Text style={s.badgePillText}>Registro de propietario</Text>
        </View>

        {/* Título */}
        <Text style={s.title}>Verifica tu negocio</Text>
        <Text style={s.subtitle}>
          Estos documentos nos ayudan a certificar tus espacios y eventos en
          Stay. Son totalmente opcionales y puedes completarlos más tarde desde
          tu panel.
        </Text>

        {/* Error de asignación de rol */}
        {asignarRol.isError ? (
          <View style={s.errorBanner}>
            <Text style={s.errorBannerText}>
              {asignarRol.error?.message ??
                'No se pudo completar el registro. Inténtalo de nuevo.'}
            </Text>
          </View>
        ) : null}

        {/* NIT */}
        <DocumentField
          styles={s}
          colors={c}
          tipo="nit"
          icon={<FileText size={22} color={c.primary} />}
          titulo="NIT (documento)"
          subtitulo="RUT o certificado tributario de la empresa"
          hint="Documento opcional para emisión de facturación y cobros de eventos."
          dropzoneTitle="Toca para subir tu documento"
          dropzoneHint="PDF o imagen, hasta 10MB"
          mutation={uploadNit}
          cargado={nitKey != null}
          onPick={pickNit}
          onDone={(key) => setNitKey(key)}
          onReset={() => setNitKey(null)}
        />

        {/* Cédula */}
        <DocumentField
          styles={s}
          colors={c}
          tipo="cedula"
          icon={<IdCard size={22} color={c.primary} />}
          titulo="Cédula del propietario"
          subtitulo="Identificación oficial del titular o representante"
          hint="Se requiere para validar la propiedad de los locales y procesar pagos."
          dropzoneTitle="Toca para subir o tomar foto de tu documento"
          dropzoneHint="JPG o PNG, hasta 10MB (ambos lados visibles)"
          mutation={uploadCedula}
          cargado={cedulaKey != null}
          onPick={pickCedula}
          onDone={(key) => setCedulaKey(key)}
          onReset={() => setCedulaKey(null)}
        />

        {/* Security banner */}
        <View style={s.securityBanner}>
          <View style={s.securityIcon}>
            <Lock size={18} color={c.secondary} />
          </View>
          <Text style={s.securityText}>
            Tus datos están protegidos bajo cifrado de extremo a extremo
            conforme a normativas de protección de datos.
          </Text>
        </View>
      </ScrollView>

      {/* Footer sticky */}
      <View style={s.footer}>
        <Pressable
          style={[s.primaryButton, !puedeFinalizar && s.primaryButtonDisabled]}
          onPress={finalizar}
          disabled={!puedeFinalizar}
          accessibilityRole="button"
          accessibilityState={{ disabled: !puedeFinalizar, busy: finalizando }}
          accessibilityHint={
            documentosCompletos ? undefined : 'Sube el NIT y la cédula para continuar.'
          }
        >
          {finalizando ? (
            <ActivityIndicator color={c.onPrimary} />
          ) : (
            <>
              <Text style={s.primaryButtonText}>Finalizar y continuar</Text>
              <Check size={20} color={c.onPrimary} />
            </>
          )}
        </Pressable>
        {!documentosCompletos ? (
          <Text style={[s.tertiaryActionText, { textAlign: 'center' }]}>
            Sube el NIT y la cédula para finalizar, o complétalo más tarde.
          </Text>
        ) : null}
        <Pressable
          style={s.tertiaryAction}
          onPress={finalizar}
          disabled={subiendo || finalizando}
          accessibilityRole="button"
        >
          <Text style={s.tertiaryActionText}>Completar más tarde</Text>
          <ArrowRight size={14} color={c.onSurfaceVariant} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

/** Selector de NIT: PDF o imagen (expo-document-picker). */
async function pickNit(): Promise<ArchivoElegido | null> {
  const res = await DocumentPicker.getDocumentAsync({
    type: ['application/pdf', 'image/*'],
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (res.canceled || !res.assets?.[0]) return null;
  const asset = res.assets[0];
  const contentType = resolverContentType(asset.mimeType, asset.name || asset.uri);
  if (!contentType || !ALLOWED.nit.includes(contentType)) {
    throw new Error('Formato no permitido (PDF o imagen).');
  }
  if (asset.size != null && asset.size > MAX_SIZE) {
    throw new Error('El archivo supera 10 MB.');
  }
  const webFile =
    Platform.OS === 'web' ? await resolverWebFile(asset.file, asset.uri) : undefined;
  return { uri: asset.uri, contentType, filename: asset.name, size: asset.size, webFile };
}

/** Selector de cédula: solo imágenes (expo-image-picker, galería). */
async function pickCedula(): Promise<ArchivoElegido | null> {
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
    throw new Error('Formato no permitido (JPG o PNG).');
  }
  if (asset.fileSize != null && asset.fileSize > MAX_SIZE) {
    throw new Error('El archivo supera 10 MB.');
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

type UploadMutation = ReturnType<typeof useUploadDocumentoMutation>;

function DocumentField({
  styles: s,
  colors: c,
  tipo,
  icon,
  titulo,
  subtitulo,
  hint,
  dropzoneTitle,
  dropzoneHint,
  mutation,
  cargado,
  onPick,
  onDone,
  onReset,
}: {
  styles: OnboardingRolStyles;
  colors: OwnerColors;
  tipo: TipoDocumento;
  icon: React.ReactNode;
  titulo: string;
  subtitulo: string;
  hint: string;
  dropzoneTitle: string;
  dropzoneHint: string;
  mutation: UploadMutation;
  cargado: boolean;
  onPick: () => Promise<ArchivoElegido | null>;
  onDone: (key: string) => void;
  onReset: () => void;
}) {
  const [archivo, setArchivo] = useState<ArchivoElegido | null>(null);
  const [errorLocal, setErrorLocal] = useState<string | null>(null);

  const seleccionarYSubir = async () => {
    if (mutation.isPending) return;
    setErrorLocal(null);
    let elegido: ArchivoElegido | null;
    try {
      elegido = await onPick();
    } catch (e) {
      setErrorLocal(e instanceof Error ? e.message : 'No se pudo abrir el selector.');
      return;
    }
    if (!elegido) return; // usuario canceló
    setArchivo(elegido);
    mutation.mutate(
      {
        tipo,
        uri: elegido.uri,
        contentType: elegido.contentType,
        filename: elegido.filename,
        webFile: elegido.webFile,
      },
      { onSuccess: ({ key }) => onDone(key) },
    );
  };

  const limpiar = () => {
    setArchivo(null);
    setErrorLocal(null);
    mutation.reset();
    onReset();
  };

  const errorMsg = errorLocal ?? (mutation.isError ? mutation.error?.message : null);

  return (
    <View style={s.documentCard}>
      {/* Encabezado del campo */}
      <View style={s.docHeader}>
        <View style={s.docHeaderLead}>
          <View style={s.docIconBadge}>{icon}</View>
          <View style={s.flex1}>
            <Text style={s.docTitle} numberOfLines={1}>
              {titulo}
            </Text>
            <Text style={s.docSubtitle}>{subtitulo}</Text>
          </View>
        </View>
        {cargado ? (
          <View style={s.badgeCargado}>
            <Check size={14} color={c.secondary} />
            <Text style={s.badgeCargadoText}>Cargado</Text>
          </View>
        ) : (
          <View style={s.badgePendiente}>
            <Clock size={14} color={c.onSurfaceVariant} />
            <Text style={s.badgePendienteText}>Pendiente</Text>
          </View>
        )}
      </View>

      {/* Cuerpo: dropzone / subiendo / cargado */}
      {mutation.isPending ? (
        <View style={s.uploadingRow}>
          <ActivityIndicator color={c.secondary} />
          <Text style={s.uploadingText}>Subiendo...</Text>
        </View>
      ) : cargado && archivo ? (
        <View style={s.previewRow}>
          <View style={s.previewLead}>
            <View style={s.previewThumb}>
              <FileIcon size={20} color={c.secondary} />
            </View>
            <View style={s.flex1}>
              <Text style={s.previewName} numberOfLines={1}>
                {archivo.filename ?? 'Documento cargado'}
              </Text>
              <Text style={s.previewMeta}>{formatSize(archivo.size)}</Text>
            </View>
          </View>
          <View style={s.previewActions}>
            <Pressable
              style={s.previewAction}
              onPress={seleccionarYSubir}
              accessibilityRole="button"
            >
              <Text style={s.previewActionText}>Cambiar</Text>
            </Pressable>
            <Pressable
              style={s.previewAction}
              onPress={limpiar}
              accessibilityRole="button"
            >
              <Text style={[s.previewActionText, s.previewActionDanger]}>
                Eliminar
              </Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable
          style={s.dropzone}
          onPress={seleccionarYSubir}
          accessibilityRole="button"
        >
          <View style={s.dropzoneIcon}>
            <Plus size={26} color={c.primary} />
          </View>
          <Text style={s.dropzoneTitle}>{dropzoneTitle}</Text>
          <Text style={s.dropzoneHint}>{dropzoneHint}</Text>
        </Pressable>
      )}

      {errorMsg ? (
        <View style={s.fieldErrorBox}>
          <Text style={s.fieldError}>{errorMsg}</Text>
          <Pressable
            style={s.previewAction}
            onPress={seleccionarYSubir}
            accessibilityRole="button"
          >
            <Text style={s.previewActionText}>Reintentar</Text>
          </Pressable>
        </View>
      ) : null}

      {/* Helper */}
      <View style={s.docHelperRow}>
        <Info size={15} color={c.primary} />
        <Text style={s.docHelperText}>{hint}</Text>
      </View>
    </View>
  );
}

function formatSize(bytes?: number): string {
  if (bytes == null) return 'Documento listo';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
