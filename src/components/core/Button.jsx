import { buttonTokens } from '@/theme'
import { cn } from '@/lib/cn'

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={cn(
      'inline-flex items-center justify-center gap-2 rounded-xl border font-semibold tracking-tight transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--focus-ring)] active:scale-[0.99]',
      buttonTokens.variant[variant],
      buttonTokens.size[size],
      className,
    )}
    {...props}
  >
    {children}
  </button>
)
