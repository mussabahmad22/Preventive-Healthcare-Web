export const bookingTokens = {
  page: 'grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]',

  sectionLabel:
    'text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-soft)]',
  sectionTitle:
    'flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-soft)]',

  summaryCard:
    'flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-surface-muted)] to-[var(--color-surface)] p-6 shadow-[0_10px_35px_var(--shadow-highlight)]',
  summaryHead:
    'flex items-center justify-between border-b border-[var(--color-border)] pb-3',
  summaryCount:
    'inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-text-soft)]',
  summaryRack: 'mt-4 text-xs font-medium text-[var(--color-text-soft)]',
  summaryName:
    'mt-1 text-sm font-semibold text-[var(--color-text)] leading-5',
  summaryPrice:
    'mt-2 text-3xl font-extrabold tracking-tight text-[var(--color-primary)]',

  fieldLabel:
    'flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]',
  fieldLabelIcon: 'text-[var(--color-primary)]',
  fieldRequired: 'text-[var(--color-accent)]',
  fieldInput:
    'w-full h-11 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 text-[var(--color-text)] placeholder:text-[var(--color-text-soft)] transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--focus-ring)] focus-visible:border-[var(--color-primary)]',
  fieldTextarea:
    'w-full min-h-[88px] rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text)] placeholder:text-[var(--color-text-soft)] transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--focus-ring)] focus-visible:border-[var(--color-primary)]',

  discountRow: 'flex items-stretch gap-2',

  mapFrame:
    'relative h-[280px] overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)]',
  mapOverlay:
    'pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[var(--color-text-muted)] shadow-sm backdrop-blur',
  mapLocateBtn:
    'absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] shadow-md backdrop-blur transition hover:bg-[var(--color-primary-soft)]',

  dateRow:
    'flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]',
  dateChip:
    'flex min-w-[84px] shrink-0 flex-col items-center gap-0.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)]/40',
  dateChipActive:
    'flex min-w-[84px] shrink-0 flex-col items-center gap-0.5 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)] px-3 py-2.5 text-[var(--color-primary)] shadow-[0_4px_14px_-4px_var(--shadow-primary)]',
  dateChipLabel: 'text-[10px] font-bold uppercase tracking-wider',
  dateChipDate: 'text-sm font-semibold',

  timeGrid: 'grid grid-cols-3 gap-2 md:grid-cols-4',
  timeChip:
    'rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)]/40',
  timeChipActive:
    'rounded-lg border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)] px-3 py-2 text-sm font-semibold text-[var(--color-primary)] shadow-[0_4px_14px_-4px_var(--shadow-primary)]',

  toggleOptional:
    'inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-primary-hover)]',

  confirmBtn:
    'flex w-full items-center justify-between gap-4 rounded-2xl bg-[var(--color-primary)] px-6 py-4 text-base font-bold text-white shadow-[0_10px_30px_-6px_var(--shadow-primary)] transition hover:bg-[var(--color-primary-hover)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--focus-ring)]',
  confirmBtnPrice: 'text-lg tracking-tight',

  backLink:
    'inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]',

  successBanner:
    'rounded-2xl border border-[var(--color-primary)] bg-[var(--color-primary-soft)] p-6 text-center shadow-[0_10px_30px_var(--shadow-highlight)]',
  successTitle: 'text-xl font-bold text-[var(--color-primary)]',
  successText: 'mt-2 text-sm text-[var(--color-text-muted)]',
}
