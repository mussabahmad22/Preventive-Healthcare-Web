import { cn } from '@/lib/cn'

export const Skeleton = ({ className }) => (
  <div
    className={cn(
      'h-4 w-40 animate-pulse rounded-md bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200',
      className,
    )}
  />
)
