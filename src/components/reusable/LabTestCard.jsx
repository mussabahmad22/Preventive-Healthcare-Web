import { Card, Button } from '@/components/core'
import { labCardTokens } from '@/theme'

const sampleIcons = {
  Blood: (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M12 3c3 4.5 5.5 7.5 5.5 10.5a5.5 5.5 0 1 1-11 0C6.5 10.5 9 7.5 12 3Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Urine: (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M8 3h8v4l-2 2v10a3 3 0 0 1-3 3h-0a3 3 0 0 1-3-3V9L8 7V3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 14h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Swab: (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 9l10 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
}

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

const sampleKey = (sample) => sample.split(' ')[0]

export const LabTestCard = ({ test, onBook }) => {
  const sampleType = sampleKey(test.sample)
  const icon = sampleIcons[sampleType] ?? sampleIcons.Blood

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className={labCardTokens.infoIcon}>{icon}</span>
          <h3 className="pt-1 text-base font-semibold leading-6 text-[var(--color-text)]">
            {test.name}
          </h3>
        </div>
        <span className={labCardTokens.discountBadge}>-{test.discount}%</span>
      </div>

      <p className="text-sm leading-6 text-[var(--color-text-muted)]">
        {test.description}
      </p>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <div className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
          <span className="text-[var(--color-primary)]">{icon}</span>
          <span className="font-medium">{test.sample}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
          <span className="text-[var(--color-primary)]"><ClockIcon /></span>
          <span className="font-medium">Reports in {test.reporting}</span>
        </div>
      </div>

      <div className={labCardTokens.cardFooter}>
        <div className="flex flex-col gap-0.5">
          <span className={labCardTokens.priceOriginal}>
            Rs. {test.originalPrice.toLocaleString()}
          </span>
          <span className={labCardTokens.priceMain}>
            <span className={labCardTokens.priceCurrency}>Rs.</span>
            {test.price.toLocaleString()}
          </span>
        </div>
        <Button variant="primary" size="sm" onClick={onBook}>Book Test →</Button>
      </div>
    </Card>
  )
}
