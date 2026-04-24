import { cn } from '@/lib/cn'

export const Stack = ({ children, className }) => (
  <div className={cn('flex flex-col gap-5', className)}>{children}</div>
)
