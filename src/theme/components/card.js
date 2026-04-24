export const cardTokens = {
  variant: {
    elevated:
      'flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_8px_30px_var(--shadow-card)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_var(--shadow-lift)] hover:border-[var(--color-primary)]/25',
    outlined:
      'flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-6',
    highlight:
      'relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-surface-muted)] to-[var(--color-surface)] p-6 shadow-[0_10px_35px_var(--shadow-highlight)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_var(--shadow-lift)]',
  },
}
