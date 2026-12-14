/**
 * Design tokens mesurés d'après la Référence 01 (FigCraft frame 19 / 1834)
 * et les deux volets de carte (FigCraft frames 6618 / 6763).
 */
export const COLORS = {
  // Fonds sombres (header, barre atouts, panneau pratique, footer)
  headerBg: '#160E09',
  brownDark: '#2A1B12',
  surfaceDark: '#1E140E',
  surfaceDarkElevated: '#241810',
  surfaceDarkBorder: '#3C2A1E',
  surfaceDarkGoldBorder: 'rgba(228, 173, 67, 0.24)',
  footerBg: '#120B07',

  // Fonds clairs (corps éditorial crème)
  cream: '#F4EBE2',
  creamCard: '#EFE3D5',
  creamElevated: '#FAF5EE',
  creamPure: '#FFFDF9',
  borderWarm: '#DCCBB8',
  borderSubtle: '#E7DACB',
  goldHairline: 'rgba(228, 173, 67, 0.42)',
  goldSoftBg: 'rgba(228, 173, 67, 0.12)',

  // Accents marque & menu
  orangeCta: '#E47B28',
  orangeCtaPressed: '#C76417',
  orangeTextOnCream: '#A44B0A',
  greenTextOnCream: '#136D45',
  menuOrange: '#E97419',
  goldAccent: '#E4AD43',

  // Alerte sans réservation (Ref 01)
  redAlert: '#971817',
  redAlertBorder: '#D85A3F',
  redLink: '#9E2A1C',

  // Accent panafricain (logo & frise)
  tricolorGreen: '#178454',
  tricolorYellow: '#F0B82C',
  tricolorRed: '#BD3B2B',

  // Textes
  inkPrimary: '#1A110B',
  inkSecondary: '#4E3F34',
  inkMuted: '#6E5B4D',
  white: '#FFFFFF',
  whiteWarm: '#FBF5EE',
  whiteMuted: '#D8C7B6',
} as const;

export const FONTS = {
  sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  display: '"Oswald", "Impact", "Arial Narrow", sans-serif',
  script: '"Kaushan Script", "Brush Script MT", cursive',
  serif: '"Playfair Display", "Georgia", "Times New Roman", serif',
} as const;

export const SHADOWS = {
  card: {
    shadowColor: '#160E09',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 3,
  },
  cardStrong: {
    shadowColor: '#160E09',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 6,
  },
  darkCard: {
    shadowColor: '#0A0502',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.28,
    shadowRadius: 32,
    elevation: 8,
  },
  ctaPrimary: {
    shadowColor: '#C76417',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 4,
  },
  dish: {
    shadowColor: '#160E09',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 4,
  },
} as const;

export const SPACING = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const RADII = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const BREAKPOINTS = {
  xs: 320,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1440,
} as const;

export const LAYOUT = {
  maxContentWidth: 1320,
  minTouchTarget: 44,
  headerHeightDesktop: 80,
  headerHeightMobile: 68,
} as const;
