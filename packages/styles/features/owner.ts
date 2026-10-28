import { StyleSheet } from 'react-native';
import { ownerColors as c } from '../colors';

/**
 * Estilos de las vistas de Propietario (tema "Celestial Navigator").
 * Fondo midnight, superficies tonales apiladas y acentos neón.
 */
export const ownerStyles = StyleSheet.create({
  // ---------- Layout base ----------
  screen: {
    flex: 1,
    backgroundColor: c.surface,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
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
    backgroundColor: c.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerEyebrow: {
    color: c.secondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  headerTitle: {
    color: c.onSurface,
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
    backgroundColor: c.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ---------- Títulos de sección ----------
  eyebrow: {
    color: c.secondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  displayTitle: {
    color: c.onSurface,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  sectionTitle: {
    color: c.onSurface,
    fontSize: 20,
    fontWeight: '700',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  link: {
    color: c.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    color: c.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyText: {
    color: c.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 21,
  },

  // ---------- Tarjetas / superficies ----------
  card: {
    backgroundColor: c.surfaceContainer,
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  cardLow: {
    backgroundColor: c.surfaceContainerLow,
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  heroBanner: {
    backgroundColor: c.surfaceContainerLow,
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
    backgroundColor: c.surfaceContainer,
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
    backgroundColor: c.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    color: c.onSurface,
    fontSize: 28,
    fontWeight: '800',
  },
  metricLabel: {
    color: c.onSurfaceVariant,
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
    backgroundColor: c.surfaceBright,
  },
  chipText: {
    color: c.onSurface,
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
    backgroundColor: 'rgba(28, 248, 178, 0.14)',
  },
  badgeSuccessText: {
    color: c.secondary,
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
    backgroundColor: 'rgba(250, 204, 21, 0.14)',
  },
  badgeWarnText: {
    color: c.warning,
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
    backgroundColor: c.surfaceBright,
  },
  ratingText: {
    color: c.onSurface,
    fontSize: 13,
    fontWeight: '700',
  },

  // ---------- Botones ----------
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: c.primaryContainer,
    borderRadius: 9999,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: c.onPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  ghostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: c.surfaceContainer,
    borderRadius: 9999,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  ghostButtonText: {
    color: c.onSurface,
    fontSize: 14,
    fontWeight: '600',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: c.danger,
    borderRadius: 9999,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  dangerButtonText: {
    color: c.onSurface,
    fontSize: 14,
    fontWeight: '700',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.surfaceContainer,
  },
  iconButtonDanger: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(229, 57, 53, 0.18)',
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
  },

  // ---------- Inputs ----------
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: c.surfaceBright,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    color: c.onSurface,
    fontSize: 15,
    padding: 0,
  },
  inputLabel: {
    color: c.secondary,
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
    backgroundColor: c.surfaceContainer,
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  inputText: {
    flex: 1,
    color: c.onSurface,
    fontSize: 15,
    padding: 0,
  },
  textArea: {
    backgroundColor: c.surfaceContainer,
    borderRadius: 14,
    padding: 16,
    minHeight: 110,
    color: c.onSurface,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  inputInvalid: {
    borderWidth: 1,
    borderColor: c.dangerSoft,
  },
  fieldError: {
    color: c.dangerSoft,
    fontSize: 12,
    marginTop: 6,
  },
  fieldHint: {
    color: c.onSurfaceVariant,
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
    backgroundColor: c.surfaceContainer,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 10,
  },

  // ---------- Selector de fecha y hora ----------
  pickerValue: {
    flex: 1,
    color: c.onSurface,
    fontSize: 15,
  },
  pickerPlaceholder: {
    flex: 1,
    color: c.onSurfaceVariant,
    fontSize: 15,
  },
  pickerPanel: {
    marginTop: 10,
    borderRadius: 14,
    padding: 8,
    backgroundColor: c.surfaceContainer,
  },
  pickerDone: {
    alignSelf: 'flex-end',
    minHeight: 44,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  pickerDoneText: {
    color: c.secondary,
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
    backgroundColor: c.surfaceContainer,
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
    borderColor: c.surfaceBright,
    backgroundColor: c.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  galleryAddText: {
    color: c.secondary,
    fontSize: 12,
    fontWeight: '600',
  },
  galleryRemove: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(2,15,59,0.8)',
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
    backgroundColor: 'rgba(2,15,59,0.8)',
  },
  galleryCoverText: {
    color: c.secondary,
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
    backgroundColor: c.surfaceContainer,
  },
  filterChipActive: {
    backgroundColor: c.primaryContainer,
  },
  filterChipText: {
    color: c.onSurfaceVariant,
    fontSize: 13,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: c.onPrimary,
    fontSize: 13,
    fontWeight: '700',
  },

  // ---------- Listas de propiedades / eventos ----------
  listCard: {
    backgroundColor: c.surfaceContainer,
    borderRadius: 20,
    overflow: 'hidden',
  },
  listImage: {
    width: '100%',
    height: 180,
    backgroundColor: c.surfaceContainerLow,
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
    backgroundColor: 'rgba(2, 15, 59, 0.7)',
  },
  listImageTagText: {
    color: c.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  listBody: {
    padding: 16,
    gap: 10,
  },
  propertyTitle: {
    color: c.onSurface,
    fontSize: 18,
    fontWeight: '800',
  },
  nitText: {
    color: c.secondary,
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
    color: c.onSurfaceVariant,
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
    borderRadius: 14,
    backgroundColor: c.surfaceBright,
    paddingVertical: 10,
    alignItems: 'center',
  },
  dateMonth: {
    color: c.secondary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  dateDay: {
    color: c.onSurface,
    fontSize: 20,
    fontWeight: '800',
  },

  // ---------- Reseñas ----------
  reviewCard: {
    backgroundColor: c.surfaceContainer,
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
    backgroundColor: c.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvatarText: {
    color: c.onSurface,
    fontSize: 14,
    fontWeight: '700',
  },
  reviewName: {
    color: c.onSurface,
    fontSize: 15,
    fontWeight: '700',
  },
  reviewMeta: {
    color: c.onSurfaceVariant,
    fontSize: 12,
  },
  reviewQuote: {
    color: c.onSurfaceVariant,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },

  // ---------- Modal ----------
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(2, 10, 50, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: c.surfaceContainerHighest,
    borderRadius: 24,
    padding: 24,
    gap: 16,
    alignItems: 'center',
  },
  modalIconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: c.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    color: c.onSurface,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalText: {
    color: c.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  modalStatsRow: {
    flexDirection: 'row',
    backgroundColor: c.surfaceContainerLow,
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
    color: c.dangerSoft,
    fontSize: 20,
    fontWeight: '800',
  },
  modalStatLabel: {
    color: c.onSurfaceVariant,
    fontSize: 12,
  },
  modalDangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: c.dangerSoft,
    borderRadius: 9999,
    paddingVertical: 15,
    width: '100%',
  },
  modalDangerText: {
    color: '#7F1D1D',
    fontSize: 15,
    fontWeight: '700',
  },
  modalCancel: {
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
    backgroundColor: c.surfaceContainer,
    borderRadius: 9999,
  },
  modalCancelText: {
    color: c.onSurface,
    fontSize: 14,
    fontWeight: '600',
  },

  // ---------- Detalle: hero image ----------
  detailHero: {
    width: '100%',
    height: 220,
    borderRadius: 24,
    backgroundColor: c.surfaceContainerLow,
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
    backgroundColor: c.surfaceContainer,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 4,
  },
  statCardLabel: {
    color: c.onSurfaceVariant,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statCardValue: {
    color: c.onSurface,
    fontSize: 14,
    fontWeight: '700',
  },

  // ---------- Footer sticky (formularios) ----------
  footerBar: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    paddingBottom: 28,
    backgroundColor: c.surfaceContainerLow,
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
    backgroundColor: c.surfaceBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: c.secondary,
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
    backgroundColor: c.surfaceBright,
    borderWidth: 1,
    borderColor: c.secondary,
  },
  selectedChipText: {
    color: c.secondary,
    fontSize: 13,
    fontWeight: '600',
  },

  divider: {
    height: 0.5,
    backgroundColor: c.ghostBorder,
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
  stateTitle: {
    color: c.onSurface,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  stateText: {
    color: c.onSurfaceVariant,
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
    backgroundColor: c.surfaceContainerHighest,
  },
  retryText: {
    color: c.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  errorBanner: {
    backgroundColor: 'rgba(229, 57, 53, 0.12)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorBannerText: {
    color: c.dangerSoft,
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
    backgroundColor: c.surfaceContainer,
    marginBottom: 16,
  },
  loadMoreText: {
    color: c.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
});
