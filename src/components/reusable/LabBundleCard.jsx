import { Card, Button } from '@/components/core'
import { labCardTokens } from '@/theme'

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5" aria-hidden="true">
    <path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const LabBundleCard = ({ bundle, onBook }) => {
  const savings = Math.round(
    ((bundle.originalPrice - bundle.price) / bundle.originalPrice) * 100,
  )
  const savedRupees = bundle.originalPrice - bundle.price
  const isFeatured = bundle.tagline === 'Most Popular'

  return (
    <Card variant="highlight">
      {isFeatured && (
        <div className={labCardTokens.popularRibbon}>Popular</div>
      )}

      <div className="flex items-center justify-between">
        <span className={labCardTokens.bundleBadge}>
          <CheckIcon />
          Bundle
        </span>
        <span className={labCardTokens.tagline}>{bundle.tagline}</span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold leading-tight tracking-tight text-[var(--color-text)]">
          {bundle.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className={labCardTokens.countBadge}>
            {bundle.includedCount} Tests
          </span>
          <span className="text-xs text-[var(--color-text-soft)]">
            Home Sample Collection
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-2">
        {bundle.includes.map((item) => (
          <li key={item} className={labCardTokens.includeItem}>
            <span className={labCardTokens.includeCheck}><CheckIcon /></span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className={labCardTokens.cardFooter}>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className={labCardTokens.priceOriginal}>
              Rs. {bundle.originalPrice.toLocaleString()}
            </span>
            <span className={labCardTokens.saveBadge}>Save {savings}%</span>
          </div>
          <span className={labCardTokens.priceMain}>
            <span className={labCardTokens.priceCurrency}>Rs.</span>
            {bundle.price.toLocaleString()}
          </span>
          <span className="text-[11px] font-medium text-[var(--color-accent)]">
            You save Rs. {savedRupees.toLocaleString()}
          </span>
        </div>
        <Button variant="coral" size="sm" onClick={onBook}>Book Bundle →</Button>
      </div>
    </Card>
  )
}
