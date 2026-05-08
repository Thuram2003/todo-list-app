/**
 * DESIGN TOKENS — single source of truth
 * Change anything here and it updates everywhere in the app.
 */

// ─── Brand Colors ────────────────────────────────────────────────────────────
export const palette = {
  // Primary (indigo) — change this to rebrand the whole app
  primary50:  '#EEF2FF',
  primary100: '#E0E7FF',
  primary500: '#6366F1',
  primary600: '#4F46E5',
  primary700: '#4338CA',

  // Semantic
  success50:  '#F0FDF4',
  success500: '#22C55E',
  success600: '#16A34A',

  warning50:  '#FFFBEB',
  warning500: '#F59E0B',
  warning600: '#D97706',

  danger50:   '#FEF2F2',
  danger500:  '#EF4444',
  danger600:  '#DC2626',

  // Neutrals
  white:      '#FFFFFF',
  black:      '#000000',

  slate50:    '#F8FAFC',
  slate100:   '#F1F5F9',
  slate200:   '#E2E8F0',
  slate300:   '#CBD5E1',
  slate400:   '#94A3B8',
  slate500:   '#64748B',
  slate700:   '#334155',
  slate900:   '#0F172A',

  // App background
  bg:         '#F4F6FB',
} as const;

// ─── Semantic Color Aliases ───────────────────────────────────────────────────
export const colors = {
  // Backgrounds
  background:       palette.bg,
  surface:          palette.white,
  surfaceSecondary: palette.slate50,

  // Text
  textPrimary:      palette.slate900,
  textSecondary:    palette.slate500,
  textMuted:        palette.slate400,
  textInverse:      palette.white,

  // Brand
  primary:          palette.primary500,
  primaryDark:      palette.primary600,
  primaryLight:     palette.primary50,

  // States
  success:          palette.success500,
  successLight:     palette.success50,
  warning:          palette.warning500,
  warningLight:     palette.warning50,
  danger:           palette.danger500,
  dangerLight:      palette.danger50,

  // Borders
  border:           palette.slate200,
  borderFocus:      palette.primary500,

  // Tab bar
  tabActive:        palette.primary500,
  tabInactive:      palette.slate400,
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────
export const typography = {
  // Font sizes
  xs:   11,
  sm:   13,
  base: 15,
  md:   17,
  lg:   20,
  xl:   24,
  xxl:  28,
  xxxl: 32,

  // Font weights (as string for RN)
  regular:    '400' as const,
  medium:     '500' as const,
  semibold:   '600' as const,
  bold:       '700' as const,
  extrabold:  '800' as const,

  // Line heights
  tight:  1.2,
  normal: 1.5,
  loose:  1.75,
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────
export const spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  xxxl: 32,
  huge: 48,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────
export const radius = {
  sm:   6,
  md:   10,
  lg:   12,
  xl:   16,
  xxl:  20,
  full: 9999,
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────
export const shadows = {
  sm: {
    shadowColor:   palette.slate900,
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius:  3,
    elevation:     1,
  },
  md: {
    shadowColor:   palette.slate900,
    shadowOffset:  { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius:  6,
    elevation:     3,
  },
  lg: {
    shadowColor:   palette.slate900,
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius:  12,
    elevation:     6,
  },
  primary: {
    shadowColor:   palette.primary500,
    shadowOffset:  { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius:  10,
    elevation:     6,
  },
} as const;

// ─── Status Bar ───────────────────────────────────────────────────────────────
export const statusBar = {
  backgroundColor: palette.bg,
  style: 'dark' as const,
} as const;
