import { cn } from '@/lib/cn'

export const IconButton = ({ icon, label, className, ...props }) => (
  <button
    className={cn(
      'inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100',
      className,
    )}
    type="button"
    aria-label={label}
    {...props}
  >
    <span
      className="inline-grid size-5 place-items-center rounded-md bg-violet-100 text-xs font-bold text-violet-600"
      aria-hidden="true"
    >
      {icon}
    </span>
    {label && <span>{label}</span>}
  </button>
)
