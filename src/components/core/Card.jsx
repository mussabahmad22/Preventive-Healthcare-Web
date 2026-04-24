import { cardTokens } from '@/theme'
import { cn } from '@/lib/cn'

export const Card = ({
  children,
  title,
  subtitle,
  variant = 'elevated',
  className,
}) => (
  <article className={cn(cardTokens.variant[variant], className)}>
    {(title || subtitle) && (
      <header className="mb-4">
        {title && (
          <h3 className="text-xl font-semibold tracking-tight text-[var(--color-text)]">
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">
            {subtitle}
          </p>
        )}
      </header>
    )}
    <div className="flex flex-1 flex-col gap-4">{children}</div>
  </article>
)
