export const Brand = {
  orange: '#EA580C',
  orangeDark: '#C2410C',
  orangeSoft: '#FFF2EA',
  navy: '#1B2431',

  bg: '#F3F4F6',
  card: '#FFFFFF',
  line: '#E6E8EC',
  lineSoft: '#F1F2F4',

  ink: '#101828',
  inkSoft: '#596575',
  inkFaint: '#98A2B3',

  green: '#1E7A38',
  greenBg: '#D0EBD7',
  star: '#F59E0B',
  fire: '#F04438',
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

export const Space = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40,
} as const;

export const Font = {
  regular: 'Montserrat_400Regular',
  medium: 'Montserrat_500Medium',
  semibold: 'Montserrat_600SemiBold',
  bold: 'Montserrat_700Bold',
  extrabold: 'Montserrat_800ExtraBold',
} as const;

export const Shadow = {
  card: {
    shadowColor: '#101828',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  bar: {
    shadowColor: '#101828',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -2 },
    elevation: 12,
  },
  float: {
    shadowColor: '#C2410C',
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
} as const;
