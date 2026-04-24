import { Heading } from '@/components/core'

export const SectionHeader = ({ eyebrow, title, description }) => (
  <header className="max-w-4xl">
    {eyebrow && (
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
        {eyebrow}
      </p>
    )}
    <Heading as="h1" className="mb-4">
      {title}
    </Heading>
    {description && (
      <p className="text-base leading-7 text-[var(--color-text-muted)] md:text-lg">
        {description}
      </p>
    )}
  </header>
)
