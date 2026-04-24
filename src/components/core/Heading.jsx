import { cn } from '@/lib/cn'

export const Heading = ({ as = 'h2', children, className }) => {
  const Component = as
  return (
    <Component
      className={cn(
        'text-4xl font-bold leading-[1.1] tracking-tight text-[var(--color-text)] md:text-5xl',
        className,
      )}
    >
      {children}
    </Component>
  )
}
