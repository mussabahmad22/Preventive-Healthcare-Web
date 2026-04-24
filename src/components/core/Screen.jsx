import { cn } from '@/lib/cn'

export const Screen = ({ children, className }) => (
  <main className={cn('w-full min-h-screen', className)}>{children}</main>
)
