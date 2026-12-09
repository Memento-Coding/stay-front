import {
  View,
  ScrollView,
  Pressable,
  Alert,
  Modal,
  TextInput,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePathname, useRouter } from 'expo-router';
import { Text, SegmentedTabs } from '@stay/ui';
import { createOwnerStyles } from '@stay/styles';
import { useThemedStyles, useTheme, type ThemeMode } from '@stay/theme';
import { useAuthStore } from '@stay/store';
import { cerrarSesionGoogle, actualizarUsuario } from '@stay/auth';
import {
  User,
  Settings,
  Building2,
  CalendarDays,
  Star,
  TrendingUp,
  FileText,
  IdCard,
  Check,
  Clock,
  Mail,
  Pencil,
  ChevronRight,
  LifeBuoy,
  ShieldCheck,
  LogOut,
  BadgeCheck,
  Info,
  Compass,
  Upload,
} from 'lucide-react-native';
import { UserAvatar } from '../../../../components/UserAvatar';
import { useOwnerDashboardView } from '../../../../hooks/owner/useOwnerDashboardView';
import { usePropietarioDocumentos } from '../../../../hooks/owner/usePropietarioDocumentos';
import { AvatarOptionsModal } from '../../../../components/AvatarOptionsModal';
import { cambiarIdioma } from '../../../../utils/idioma';
import { useState } from 'react';
import { t, useI18nStore, type ModoIdioma } from '@stay/i18n';

const URL_PRIVACIDAD = 'https://www.stay-app.dev/privacidad';

const themeTabs = () => [
  { key: 'light', label: t('perfil.temaClaro') },
  { key: 'dark', label: t('perfil.temaOscuro') },
  { key: 'system', label: t('perfil.temaSistema') },
];

// Los nombres de idioma van siempre en su propio idioma.
const idiomaTabs = () => [
  { key: 'system', label: t('perfil.idiomaAuto') },
  { key: 'es', label: 'Español' },
  { key: 'en', label: 'English' },
];

export default function OwnerPerfil() {
  const router = useRouter();
  const s = useThemedStyles(createOwnerStyles);
  const { palette, mode, setMode } = useTheme();
  const c = palette.ownerColors;
  const modoIdioma = useI18nStore((st) => st.modo);
  const pathname = usePathname();

  const usuario = useAuthStore((st) => st.userData ?? st.usuario);
  const logout = useAuthStore((st) => st.logout);
  const setUsuario = useAuthStore((st) => st.setUsuario);

  // Estado real del NIT y la cédula (antes estaba fijo: "NIT cargado").
  const docs = usePropietarioDocumentos();
  const verificado = docs.completos === 2;

  // Edición del nombre (PUT /usuarios/{id}).
  const [editandoNombre, setEditandoNombre] = useState(false);
  const [nombreNuevo, setNombreNuevo] = useState('');
  const [guardandoNombre, setGuardandoNombre] = useState(false);

  // Métricas reales del negocio (antes eran cifras mock fijas).
  const { totalPropiedades, totalEventos, totalResenas, ratingPromedio } =
    useOwnerDashboardView();

  const nombre = usuario?.nombre?.trim() || t('owner.propietario');
  const correo = usuario?.correo_electronico || 'propietario@stay.com';

  // Modal de gestión de foto de perfil (tomar/elegir/eliminar).
  const [avatarModal, setAvatarModal] = useState(false);

  const abrirEdicionNombre = () => {
    setNombreNuevo(usuario?.nombre ?? '');
    setEditandoNombre(true);
  };

  const guardarNombre = async () => {
    const limpio = nombreNuevo.trim();
    if (!limpio) {
      Alert.alert(t('operfil.editarNombre'), t('operfil.nombreVacio'));
      return;
    }
    if (!usuario?.id_usuario || limpio === usuario.nombre) {
      setEditandoNombre(false);
      return;
    }
    setGuardandoNombre(true);
    try {
      await actualizarUsuario(usuario.id_usuario, { nombre: limpio });
      setUsuario({ ...usuario, nombre: limpio });
      setEditandoNombre(false);
    } catch {
      Alert.alert(t('operfil.editarNombre'), t('operfil.errNombre'));
    } finally {
      setGuardandoNombre(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(t('perfil.cerrarSesion'), t('operfil.confirmarCerrar'), [
      { text: t('comun.cancelar'), style: 'cancel' },
      {
        text: t('perfil.cerrarSesion'),
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/auth/login');
          // Cierra también la sesión de Google en el navegador (Android).
          void cerrarSesionGoogle();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <View>
              <Text style={s.headerTitle}>{t('tabs.perfil')}</Text>
            </View>
          </View>
          <View style={s.headerActions}>
            <Settings size={22} color={c.onSurfaceVariant} />
            <UserAvatar
              size={40}
              backgroundColor={c.primary}
              foregroundColor={c.onPrimary}
            />
          </View>
        </View>

        {/* Tarjeta de perfil */}
        <View style={s.heroBanner}>
          <View style={{ alignItems: 'center', gap: 8 }}>
            <Pressable
              style={{
                width: 104,
                height: 104,
                borderRadius: 52,
                borderWidth: 2,
                borderColor: c.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => setAvatarModal(true)}
              accessibilityLabel={t('comun.cambiarFoto')}
              accessibilityRole="button"
            >
              <UserAvatar
                size={92}
                backgroundColor={c.surfaceContainer}
                foregroundColor={c.primary}
              />
            </Pressable>
            <Text style={s.displayTitle}>{nombre}</Text>
            <Text style={s.subtitle}>{correo}</Text>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 4 }}>
              <View style={s.chip}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.secondary }} />
                <Text style={s.chipText}>{t('owner.propietario')}</Text>
              </View>
              {verificado ? (
                <View style={s.badgeSuccess}>
                  <BadgeCheck size={13} color={c.secondary} />
                  <Text style={s.badgeSuccessText}>{t('operfil.verificado')}</Text>
                </View>
              ) : (
                <View style={s.badgeWarn}>
                  <Clock size={12} color={c.warning} />
                  <Text style={s.badgeWarnText}>{t('operfil.sinVerificar')}</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Resumen del negocio */}
        <View style={s.sectionHeaderRow}>
          <Text style={[s.sectionTitle, s.sectionHeaderTitle]} numberOfLines={1}>{t('operfil.resumen')}</Text>
          <View style={s.sectionHeaderAction}>
            <TrendingUp size={14} color={c.secondary} />
            <Text style={s.link}>{t('operfil.metricas')}</Text>
          </View>
        </View>
        <View style={s.statRow}>
          <View style={s.statCard}>
            <Building2 size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{totalPropiedades}</Text>
            <Text style={s.statCardLabel}>{t('operfil.totalPropiedades')}</Text>
          </View>
          <View style={s.statCard}>
            <CalendarDays size={18} color={c.secondary} />
            <Text style={s.statCardValue}>{totalEventos}</Text>
            <Text style={s.statCardLabel}>{t('operfil.totalEventos')}</Text>
          </View>
          <View style={s.statCard}>
            <Star size={18} color={c.secondary} />
            <Text style={[s.statCardValue, { color: c.secondary }]}>
              {ratingPromedio > 0 ? `${ratingPromedio.toFixed(1)} ★` : '—'}
            </Text>
            <Text style={s.statCardLabel}>{t('operfil.calificacion')}</Text>
          </View>
        </View>

        {/* Verificación y documentos (estado real desde GET /propietarios/{id}) */}
        <View style={s.sectionHeaderStack}>
          <Text style={s.sectionTitle}>{t('operfil.verificacion')}</Text>
          <Text style={s.link}>{t('operfil.completados', { n: docs.completos })}</Text>
        </View>
        <View style={s.card}>
          {verificado ? (
            <View style={[s.chip, { alignSelf: 'stretch', justifyContent: 'center' }]}>
              <ShieldCheck size={14} color={c.secondary} />
              <Text style={s.chipText}>{t('operfil.certificada')}</Text>
            </View>
          ) : null}

          {docs.cargando ? (
            <ActivityIndicator color={c.secondary} />
          ) : docs.error ? (
            <Pressable onPress={() => docs.reintentar()} accessibilityRole="button">
              <Text style={[s.metaText, { color: c.danger }]}>{t('operfil.errDocs')}</Text>
            </Pressable>
          ) : (
            <>
              <FilaDocumento
                s={s}
                c={c}
                icon={<FileText size={18} color={c.secondary} />}
                titulo={t('verif.nitTitulo')}
                cargado={docs.tieneNit}
                subiendo={docs.subiendo === 'nit'}
                deshabilitado={docs.subiendo != null}
                onPress={() => docs.subir('nit')}
                testID="perfil-doc-nit"
              />
              <View style={s.divider} />
              <FilaDocumento
                s={s}
                c={c}
                icon={<IdCard size={18} color={c.secondary} />}
                titulo={t('operfil.cc')}
                cargado={docs.tieneCedula}
                subiendo={docs.subiendo === 'cedula'}
                deshabilitado={docs.subiendo != null}
                onPress={() => docs.subir('cedula')}
                testID="perfil-doc-cedula"
              />
              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                <Info size={14} color={c.onSurfaceVariant} />
                <Text style={[s.metaText, { flex: 1 }]}>
                  {verificado ? t('operfil.docsCompletos') : t('operfil.pendienteVerif')}
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Cuenta */}
        <Text style={s.sectionTitle}>{t('perfil.cuenta')}</Text>
        <View style={s.card}>
          <Pressable
            style={s.sectionHeaderRow}
            onPress={abrirEdicionNombre}
            accessibilityRole="button"
            accessibilityLabel={`${t('operfil.editarNombre')}: ${nombre}`}
            testID="perfil-editar-nombre"
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}>
                <User size={18} color={c.secondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.eyebrow}>{t('operfil.nombreLegal')}</Text>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>{nombre}</Text>
              </View>
            </View>
            <Pencil size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <View style={s.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}>
                <Mail size={18} color={c.secondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.eyebrow}>{t('operfil.correoComercial')}</Text>
                <Text style={{ color: c.onSurface, fontWeight: '700' }} numberOfLines={1}>{correo}</Text>
                <Text style={s.metaText}>{t('operfil.correoAcceso')}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Mi negocio */}
        <Text style={s.sectionTitle}>{t('operfil.miNegocio')}</Text>
        <View style={s.card}>
          <Pressable style={s.sectionHeaderRow} onPress={() => router.push('/(owner)/(tabs)/propiedades')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><Building2 size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>{t('operfil.misPropiedades')}</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{totalPropiedades} activas en alquiler</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow} onPress={() => router.push('/(owner)/(tabs)/eventos')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><CalendarDays size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>{t('operfil.misEventos')}</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{totalEventos} programados</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow} onPress={() => router.push('/(owner)/(tabs)/resenas')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><Star size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>{t('operfil.misCalificaciones')}</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{totalResenas} recibidas</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable
            style={s.sectionHeaderRow}
            onPress={() => router.push('/(owner)/explorar' as never)}
            accessibilityRole="button"
            testID="perfil-explorar"
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={s.metricIconBox}><Compass size={18} color={c.secondary} /></View>
              <View>
                <Text style={{ color: c.onSurface, fontWeight: '700' }}>{t('operfil.explorar')}</Text>
                <Text style={[s.metaText, { color: c.secondary }]}>{t('operfil.explorarSub')}</Text>
              </View>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
        </View>

        {/* Apariencia */}
        <Text style={s.sectionTitle}>{t('perfil.apariencia')}</Text>
        <View style={s.card}>
          <SegmentedTabs
            variant="filled"
            tabs={themeTabs()}
            activeTab={mode}
            onTabPress={(k) => setMode(k as ThemeMode)}
          />
        </View>

        {/* Idioma: automático (el del teléfono), español o inglés */}
        <Text style={s.sectionTitle}>{t('perfil.idioma')}</Text>
        <View style={s.card}>
          <SegmentedTabs
            variant="filled"
            tabs={idiomaTabs()}
            activeTab={modoIdioma}
            onTabPress={(k) => cambiarIdioma(k as ModoIdioma, pathname)}
          />
        </View>

        {/* Acciones */}
        <View style={s.card}>
          <Pressable
            style={s.sectionHeaderRow}
            onPress={() => router.push('/support' as never)}
            accessibilityRole="button"
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <LifeBuoy size={18} color={c.secondary} />
              <Text style={{ color: c.onSurface, fontWeight: '600' }}>{t('operfil.ayuda')}</Text>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable
            style={s.sectionHeaderRow}
            onPress={() => Linking.openURL(URL_PRIVACIDAD)}
            accessibilityRole="link"
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <ShieldCheck size={18} color={c.secondary} />
              <Text style={{ color: c.onSurface, fontWeight: '600' }}>{t('operfil.terminos')}</Text>
            </View>
            <ChevronRight size={18} color={c.onSurfaceVariant} />
          </Pressable>
          <View style={s.divider} />
          <Pressable style={s.sectionHeaderRow} onPress={handleLogout}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <LogOut size={18} color={c.danger} />
              <Text style={{ color: c.danger, fontWeight: '700' }}>{t('perfil.cerrarSesion')}</Text>
            </View>
            <ChevronRight size={18} color={c.danger} />
          </Pressable>
        </View>

        <Text style={[s.metaText, { textAlign: 'center', marginTop: 4 }]}>
          Stay · Panel de propietario
        </Text>
      </ScrollView>

      <Modal
        visible={editandoNombre}
        transparent
        animationType="fade"
        onRequestClose={() => setEditandoNombre(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: c.modalOverlay,
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <View style={[s.card, { gap: 14 }]}>
            <Text style={s.sectionTitle}>{t('operfil.editarNombre')}</Text>
            <TextInput
              value={nombreNuevo}
              onChangeText={setNombreNuevo}
              autoFocus
              maxLength={100}
              editable={!guardandoNombre}
              onSubmitEditing={guardarNombre}
              returnKeyType="done"
              accessibilityLabel={t('operfil.nombreLegal')}
              testID="perfil-nombre-input"
              style={{
                borderWidth: 1,
                borderColor: c.ghostBorder,
                borderRadius: 12,
                paddingHorizontal: 14,
                paddingVertical: 12,
                fontSize: 16,
                color: c.onSurface,
              }}
              placeholderTextColor={c.onSurfaceVariant}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
              <Pressable
                onPress={() => setEditandoNombre(false)}
                disabled={guardandoNombre}
                accessibilityRole="button"
                style={{ paddingVertical: 10, paddingHorizontal: 14 }}
              >
                <Text style={s.link}>{t('comun.cancelar')}</Text>
              </Pressable>
              <Pressable
                onPress={guardarNombre}
                disabled={guardandoNombre}
                accessibilityRole="button"
                testID="perfil-nombre-guardar"
                style={s.primaryButton}
              >
                {guardandoNombre ? (
                  <ActivityIndicator size="small" color={c.onPrimary} />
                ) : (
                  <Text style={s.primaryButtonText}>{t('comun.guardarCambios')}</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <AvatarOptionsModal
        visible={avatarModal}
        onClose={() => setAvatarModal(false)}
        colors={{
          surface: c.surface,
          text: c.onSurface,
          textMuted: c.onSurfaceVariant,
          rowBg: c.surfaceContainerLow,
          danger: c.danger,
          overlay: c.modalOverlay,
        }}
      />
    </SafeAreaView>
  );
}

type OwnerStyles = ReturnType<typeof createOwnerStyles>;

/** Fila de un documento del propietario: estado real y botón para subirlo o cambiarlo. */
function FilaDocumento({
  s,
  c,
  icon,
  titulo,
  cargado,
  subiendo,
  deshabilitado,
  onPress,
  testID,
}: {
  s: OwnerStyles;
  c: ReturnType<typeof useTheme>['palette']['ownerColors'];
  icon: React.ReactNode;
  titulo: string;
  cargado: boolean;
  subiendo: boolean;
  deshabilitado: boolean;
  onPress: () => void;
  testID: string;
}) {
  return (
    <View style={s.sectionHeaderRow}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
        <View style={s.metricIconBox}>{icon}</View>
        <View>
          <Text style={{ color: c.onSurface, fontWeight: '700' }}>{titulo}</Text>
          {cargado ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Check size={13} color={c.secondary} />
              <Text style={[s.metaText, { color: c.secondary }]}>{t('verif.cargado')}</Text>
            </View>
          ) : (
            <View style={s.badgeWarn}>
              <Clock size={12} color={c.warning} />
              <Text style={s.badgeWarnText}>{t('verif.pendiente')}</Text>
            </View>
          )}
        </View>
      </View>
      {subiendo ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <ActivityIndicator size="small" color={c.secondary} />
          <Text style={s.metaText}>{t('operfil.subiendo')}</Text>
        </View>
      ) : cargado ? (
        <Pressable
          onPress={onPress}
          disabled={deshabilitado}
          accessibilityRole="button"
          accessibilityLabel={`${t('comun.cambiar')} ${titulo}`}
          testID={testID}
          hitSlop={8}
        >
          <Text style={s.link}>{t('comun.cambiar')}</Text>
        </Pressable>
      ) : (
        <Pressable
          style={s.primaryButton}
          onPress={onPress}
          disabled={deshabilitado}
          accessibilityRole="button"
          accessibilityLabel={`${t('operfil.subir')} ${titulo}`}
          testID={testID}
        >
          <Upload size={14} color={c.onPrimary} />
          <Text style={s.primaryButtonText}>{t('operfil.subir')}</Text>
        </Pressable>
      )}
    </View>
  );
}
