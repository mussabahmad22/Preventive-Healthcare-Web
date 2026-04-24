import { inputTokens } from '@/theme'
import { cn } from '@/lib/cn'

export const Input = ({ label, id, className, ...props }) => (
  <div className="flex flex-col gap-2">
    {label && (
      <label className="text-sm font-medium text-slate-700" htmlFor={id}>
        {label}
      </label>
    )}
    <input id={id} className={cn(inputTokens.variant.default, className)} {...props} />
  </div>
)
