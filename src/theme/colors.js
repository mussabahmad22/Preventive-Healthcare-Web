import { palette } from '@/theme/palette'

const light = {
  primary: palette.marham.navy,
  primaryHover: palette.marham.navyDeep,
  primarySoft: palette.marham.skyTint,
  primarySoftHover: '#e6f4fc',

  accent: '#0891b2',
  accentHover: '#0e7490',
  accentSoft: '#cffafe',

  surface: '#ffffff',
  surfaceMuted: palette.marham.skyTint,
  surfaceSubtle: '#f8fbfd',

  border: palette.marham.border,
  borderStrong: '#cfdbe6',

  text: '#0f172a',
  textMuted: palette.marham.neutral,
  textSoft: '#64748b',
  textInverse: '#ffffff',

  focusRing: 'rgba(1, 78, 120, 0.18)',
  shadowPrimary: 'rgba(1, 78, 120, 0.25)',
  shadowAccent: 'rgba(8, 145, 178, 0.25)',
  shadowCard: 'rgba(15, 23, 42, 0.06)',
  shadowHighlight: 'rgba(1, 78, 120, 0.10)',
  shadowLift: 'rgba(1, 78, 120, 0.18)',
}

export const colors = {
  light,
  dark: light,
}
