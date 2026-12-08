import { StyleSheet } from 'react-native';
import type { Palette } from '../colors';

/**
 * Estilos de las vistas de Propietario (tema "Celestial Navigator").
 * Fondo midnight, superficies tonales apiladas y acentos neón.
 */
export const createOwnerStyles = (p: Palette) =>
  StyleSheet.create({
  // ---------- Layout base ----------
  screen: {
    flex: 1,
    backgroundColor: p.ownerColors.surface,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
    gap: 20,
  },

  // ---------- Header ----------
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerLogoBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: p.ownerColors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerEyebrow: {
    color: p.ownerColors.secondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  headerTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 22,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: p.ownerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ---------- Títulos de sección ----------
  eyebrow: {
    color: p.ownerColors.secondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  displayTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sectionTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 20,
    fontWeight: '700',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  // Título de sección que ocupa el ancho flexible y deja respirar la acción.
  // Evita que títulos largos choquen con el enlace "Ver todas".
  sectionHeaderTitle: {
    flex: 1,
    marginRight: 12,
  },
  // La acción (enlace/chip) no se encoge ni se parte.
  sectionHeaderAction: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  // Contador a la derecha de un título de sección (p. ej. "N coincidencias").
  // No se encoge y mantiene una separación clara del título a su izquierda.
  sectionHeaderCount: {
    flexShrink: 0,
    marginLeft: 12,
    textAlign: 'right',
  },
  // Acción discreta en encabezados grandes (p. ej. "Crear" junto al título).
  // Pastilla sutil que no compite con el título ni domina la sección.
  headerActionButton: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  headerActionButtonText: {
    color: p.ownerColors.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
  // Encabezado en columna: título arriba, indicador/subtítulo debajo.
  sectionHeaderStack: {
    gap: 4,
  },
  link: {
    color: p.ownerColors.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 21,
  },

  // ---------- Tarjetas / superficies ----------
  card: {
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  cardLow: {
    backgroundColor: p.ownerColors.surfaceContainerLow,
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  heroBanner: {
    backgroundColor: p.ownerColors.surfaceContainerLow,
    borderRadius: 24,
    padding: 20,
    gap: 8,
    overflow: 'hidden',
  },

  // ---------- Métricas (grid del dashboard) ----------
  metricGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  metricCard: {
    flexGrow: 1,
    flexBasis: '46%',
    minHeight: 132,
    justifyContent: 'space-between',
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 18,
    padding: 16,
    gap: 6,
  },
  metricTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: p.ownerColors.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    color: p.ownerColors.onSurface,
    fontSize: 28,
    fontWeight: '800',
  },
  metricLabel: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 13,
  },

  // ---------- Chips / badges ----------
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.surfaceBright,
  },
  chipText: {
    color: p.ownerColors.onSurface,
    fontSize: 12,
    fontWeight: '600',
  },
  badgeSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.badgeSuccessTint,
  },
  badgeSuccessText: {
    color: p.ownerColors.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  badgeWarn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.badgeWarnTint,
  },
  badgeWarnText: {
    color: p.ownerColors.warning,
    fontSize: 12,
    fontWeight: '700',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.surfaceBright,
  },
  ratingText: {
    color: p.ownerColors.onSurface,
    fontSize: 13,
    fontWeight: '700',
  },

  // ---------- Botones ----------
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: p.ownerColors.primaryContainer,
    borderRadius: 9999,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: p.ownerColors.onPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  ghostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 9999,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  ghostButtonText: {
    color: p.ownerColors.onSurface,
    fontSize: 14,
    fontWeight: '600',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: p.ownerColors.danger,
    borderRadius: 9999,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  dangerButtonText: {
    color: p.ownerColors.onSurface,
    fontSize: 14,
    fontWeight: '700',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  iconButtonDanger: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: p.ownerColors.dangerTint,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  // Banner promocional (eventos): texto arriba con su icono, acción debajo a
  // ancho completo. Evita que el botón comprima y corte el mensaje.
  promoBanner: {
    gap: 14,
  },
  promoBannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  promoBannerTitle: {
    color: p.ownerColors.onSurface,
    fontWeight: '700',
    fontSize: 15,
  },

  // ---------- Inputs ----------
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: p.ownerColors.surfaceBright,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    color: p.ownerColors.onSurface,
    fontSize: 15,
    padding: 0,
  },
  inputLabel: {
    color: p.ownerColors.secondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  inputText: {
    flex: 1,
    color: p.ownerColors.onSurface,
    fontSize: 15,
    padding: 0,
  },
  textArea: {
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 14,
    padding: 16,
    minHeight: 110,
    color: p.ownerColors.onSurface,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  inputInvalid: {
    borderWidth: 1,
    borderColor: p.ownerColors.dangerSoft,
  },
  fieldError: {
    color: p.ownerColors.dangerSoft,
    fontSize: 12,
    marginTop: 6,
  },
  fieldHint: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 12,
    marginTop: 6,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  photoPreview: {
    width: '100%',
    height: 180,
    borderRadius: 14,
    marginTop: 10,
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 10,
  },

  // ---------- Selector de fecha y hora ----------
  pickerValue: {
    flex: 1,
    color: p.ownerColors.onSurface,
    fontSize: 15,
  },
  pickerPlaceholder: {
    flex: 1,
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 15,
  },
  pickerPanel: {
    marginTop: 10,
    borderRadius: 14,
    padding: 8,
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  pickerDone: {
    alignSelf: 'flex-end',
    minHeight: 44,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  pickerDoneText: {
    color: p.ownerColors.secondary,
    fontSize: 15,
    fontWeight: '700',
  },

  // ---------- Galería de imágenes (formularios) ----------
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  galleryTile: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  galleryAddTile: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: p.ownerColors.surfaceBright,
    backgroundColor: p.ownerColors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  galleryAddText: {
    color: p.ownerColors.secondary,
    fontSize: 12,
    fontWeight: '600',
  },
  // Fondo oscuro fijo + borde blanco: se distingue sobre fotos claras y
  // oscuras por igual (antes usaba tagBg y se perdía en fotos oscuras).
  galleryRemove: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  galleryCoverTag: {
    position: 'absolute',
    left: 6,
    bottom: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.tagBg,
  },
  galleryCoverText: {
    color: p.ownerColors.secondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // ---------- Filtros (segmented) ----------
  filterRow: {
    flexDirection: 'row',
    gap: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.surfaceContainer,
  },
  filterChipActive: {
    backgroundColor: p.ownerColors.primaryContainer,
  },
  filterChipText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 13,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: p.ownerColors.onPrimary,
    fontSize: 13,
    fontWeight: '700',
  },

  // ---------- Listas de propiedades / eventos ----------
  listCard: {
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 20,
    overflow: 'hidden',
  },
  // Media inmersiva unificada de las tarjetas de lista (reemplaza alturas
  // dispares 180/90/72). Un solo formato en todo el panel.
  cardMedia: {
    width: '100%',
    height: 170,
  },
  cardMediaRow: {
    width: 96,
    height: 96,
    borderRadius: 16,
  },
  listImage: {
    width: '100%',
    height: 180,
    backgroundColor: p.ownerColors.surfaceContainerLow,
  },
  listImageTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: p.ownerColors.tagBg,
  },
  listImageTagText: {
    color: p.ownerColors.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  listBody: {
    padding: 16,
    gap: 10,
  },
  propertyTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 18,
    fontWeight: '800',
  },
  nitText: {
    color: p.ownerColors.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  metaText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 13,
  },

  // ---------- Evento (fila fecha) ----------
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  dateBox: {
    width: 60,
    minHeight: 60,
    borderRadius: 14,
    backgroundColor: p.ownerColors.surfaceBright,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  dateMonth: {
    color: p.ownerColors.secondary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  dateDay: {
    color: p.ownerColors.onSurface,
    fontSize: 20,
    fontWeight: '800',
  },

  // ---------- Reseñas ----------
  reviewCard: {
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 18,
    padding: 16,
    gap: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reviewUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  reviewAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: p.ownerColors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvatarText: {
    color: p.ownerColors.onSurface,
    fontSize: 14,
    fontWeight: '700',
  },
  reviewName: {
    color: p.ownerColors.onSurface,
    fontSize: 15,
    fontWeight: '700',
  },
  reviewMeta: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 12,
  },
  reviewQuote: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },

  // ---------- Modal ----------
  modalOverlay: {
    flex: 1,
    backgroundColor: p.ownerColors.modalOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: p.ownerColors.surfaceContainerHighest,
    borderRadius: 24,
    padding: 24,
    gap: 16,
    alignItems: 'center',
  },
  modalIconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: p.ownerColors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  modalStatsRow: {
    flexDirection: 'row',
    backgroundColor: p.ownerColors.surfaceContainerLow,
    borderRadius: 16,
    paddingVertical: 14,
    width: '100%',
  },
  modalStat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  modalStatValue: {
    color: p.ownerColors.dangerSoft,
    fontSize: 20,
    fontWeight: '800',
  },
  modalStatLabel: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 12,
  },
  modalDangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: p.ownerColors.dangerSoft,
    borderRadius: 9999,
    paddingVertical: 15,
    width: '100%',
  },
  modalDangerText: {
    color: p.ownerColors.modalDangerText,
    fontSize: 15,
    fontWeight: '700',
  },
  modalCancel: {
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 9999,
  },
  modalCancelText: {
    color: p.ownerColors.onSurface,
    fontSize: 14,
    fontWeight: '600',
  },

  // ---------- Detalle: hero image ----------
  detailHero: {
    width: '100%',
    height: 220,
    borderRadius: 24,
    backgroundColor: p.ownerColors.surfaceContainerLow,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  detailHeroImage: {
    ...StyleSheet.absoluteFill,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: p.ownerColors.surfaceContainer,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 4,
  },
  statCardLabel: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statCardValue: {
    color: p.ownerColors.onSurface,
    fontSize: 14,
    fontWeight: '700',
  },

  // ---------- Footer sticky (formularios) ----------
  footerBar: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    paddingBottom: 28,
    backgroundColor: p.ownerColors.surfaceContainerLow,
  },

  // ---------- Selección (crear evento) ----------
  selectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: p.ownerColors.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: p.ownerColors.secondary,
  },
  selectedChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 9999,
    // Texto `secondary` sobre `surfaceBright`: ~8:1. El par anterior
    // (`onSecondaryContainer` sobre `secondaryContainer`) daba ~3:1.
    backgroundColor: p.ownerColors.surfaceBright,
    borderWidth: 1,
    borderColor: p.ownerColors.secondary,
  },
  selectedChipText: {
    color: p.ownerColors.secondary,
    fontSize: 13,
    fontWeight: '600',
  },

  divider: {
    height: 0.5,
    backgroundColor: p.ownerColors.ghostBorder,
  },

  // ---------- Estados (carga / error / vacío) ----------
  // Misma convención que `preferencesStyles`, con la paleta de propietario.
  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
    gap: 12,
  },
  // Variante que llena el alto disponible (estados de pantalla completa).
  centerBoxFill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  stateTitle: {
    color: p.ownerColors.onSurface,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  stateText: {
    color: p.ownerColors.onSurfaceVariant,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: p.ownerColors.surfaceContainerHighest,
  },
  retryText: {
    color: p.ownerColors.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  errorBanner: {
    backgroundColor: p.ownerColors.dangerTint,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorBannerText: {
    color: p.ownerColors.dangerSoft,
    fontSize: 13,
    lineHeight: 18,
  },
  loadMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: p.ownerColors.surfaceContainer,
    marginBottom: 16,
  },
  loadMoreText: {
    color: p.ownerColors.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
});

export type OwnerStyles = ReturnType<typeof createOwnerStyles>;
