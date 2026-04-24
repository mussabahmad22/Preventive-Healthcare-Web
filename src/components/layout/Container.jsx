import { cn } from '@/lib/cn'

export const Container = ({ children, className }) => (
  <div className={cn('w-full px-4 py-6 md:px-8 md:py-8 lg:px-10', className)}>{children}</div>
)
