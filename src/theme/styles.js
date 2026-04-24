import { colors } from '@/theme/colors'
import { radii } from '@/theme/radii'
import { spacing } from '@/theme/spacing'
import { typography } from '@/theme/typography'

export const getCssVariables = (mode = 'light') => {
  const c = colors[mode] ?? colors.light

  return {
    '--color-primary': c.primary,
    '--color-primary-hover': c.primaryHover,
    '--color-primary-soft': c.primarySoft,
    '--color-primary-soft-hover': c.primarySoftHover,

    '--color-accent': c.accent,
    '--color-accent-hover': c.accentHover,
    '--color-accent-soft': c.accentSoft,

    '--color-surface': c.surface,
    '--color-surface-muted': c.surfaceMuted,
    '--color-surface-subtle': c.surfaceSubtle,

    '--color-border': c.border,
    '--color-border-strong': c.borderStrong,

    '--color-text': c.text,
    '--color-text-muted': c.textMuted,
    '--color-text-soft': c.textSoft,
    '--color-text-inverse': c.textInverse,

    '--focus-ring': c.focusRing,
    '--shadow-primary': c.shadowPrimary,
    '--shadow-accent': c.shadowAccent,
    '--shadow-card': c.shadowCard,
    '--shadow-highlight': c.shadowHighlight,
    '--shadow-lift': c.shadowLift,

    '--font-body': typography.fontFamily.body,
    '--font-heading': typography.fontFamily.heading,
    '--radius-sm': radii.sm,
    '--radius-md': radii.md,
    '--radius-lg': radii.lg,
    '--radius-pill': radii.pill,
    '--space-2': spacing[2],
    '--space-3': spacing[3],
    '--space-4': spacing[4],
    '--space-6': spacing[6],
  }
}
