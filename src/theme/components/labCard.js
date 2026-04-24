export const labCardTokens = {
  priceMain:
    'text-[26px] font-extrabold leading-none tracking-tight text-[var(--color-primary)]',
  priceCurrency:
    'text-sm font-semibold text-[var(--color-primary)]/70 mr-1',
  priceOriginal: 'text-sm text-[var(--color-text-soft)] line-through',

  discountBadge:
    'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[var(--color-accent)] text-white shadow-[0_4px_12px_-2px_var(--shadow-accent)]',
  saveBadge:
    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--color-accent-soft)] text-[var(--color-accent)]',
  bundleBadge:
    'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] bg-[var(--color-primary)] text-white',
  popularRibbon:
    'absolute -right-10 top-5 rotate-45 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-hover)] text-white text-[10px] font-bold tracking-widest uppercase px-12 py-1 shadow-[0_4px_12px_var(--shadow-accent)]',

  infoRow:
    'flex items-center gap-2.5 text-sm text-[var(--color-text-muted)]',
  infoIcon:
    'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary-soft)] to-white text-[var(--color-primary)] border border-[var(--color-border)]',

  heroSurface:
    'relative overflow-hidden rounded-3xl border border-[var(--color-border)] shadow-[0_20px_60px_var(--shadow-highlight)]',
  heroMediaFrame:
    'pointer-events-none absolute inset-0 z-0',
  heroMediaImage:
    'h-full w-full object-cover object-center',
  heroMediaOverlay:
    'absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/85 to-[var(--color-primary)]/55',
  heroMediaVignette:
    'absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30',
  heroContent:
    'relative z-10 max-w-2xl p-8 md:p-12',
  heroEyebrow:
    'mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur',
  heroTitle:
    'text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl',
  heroDescription:
    'mt-4 text-base leading-7 text-white/85 md:text-lg',

  trustPill:
    'inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-3.5 py-1.5 text-xs font-semibold text-white',
  trustIcon:
    'inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-[0_4px_10px_var(--shadow-accent)]',

  statStrip:
    'grid grid-cols-2 gap-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur p-5 md:grid-cols-4',
  statValue:
    'text-2xl font-extrabold tracking-tight text-white',
  statLabel:
    'text-[11px] font-medium uppercase tracking-[0.12em] text-white/75',

  includeItem:
    'flex items-start gap-2.5 text-sm text-[var(--color-text-muted)] leading-6',
  includeCheck:
    'mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white',

  tagline:
    'text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]',
  countBadge:
    'inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-primary)]',

  divider: 'border-t border-[var(--color-border)]',
  cardFooter:
    'mt-auto flex items-end justify-between gap-3 border-t border-[var(--color-border)] pt-4',

  sectionEyebrow:
    'text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]',

  tabBar:
    'inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-[0_4px_14px_var(--shadow-card)]',
  tabActive:
    'inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-4px_var(--shadow-primary)] transition',
  tabInactive:
    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]',
  tabCountActive:
    'inline-flex min-w-[22px] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-[11px] font-bold text-white',
  tabCountInactive:
    'inline-flex min-w-[22px] items-center justify-center rounded-full bg-[var(--color-primary-soft)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--color-primary)]',
}
