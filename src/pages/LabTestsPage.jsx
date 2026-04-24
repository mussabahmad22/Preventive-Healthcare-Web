import { useState } from 'react'
import { Stack } from '@/components/layout'
import { SectionHeader, LabTestCard, LabBundleCard } from '@/components/reusable'
import { labCardTokens } from '@/theme'
import { labTests, labBundles } from '@/data/labTests'

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
)
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const BoltIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
)
const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

const trustSignals = [
  { icon: HomeIcon, label: 'Home Sample Collection' },
  { icon: ShieldIcon, label: '100% Verified Labs' },
  { icon: BoltIcon, label: 'Same-Day Reports' },
  { icon: LockIcon, label: 'Confidential Results' },
]

const stats = [
  { value: '50+', label: 'Lab Tests' },
  { value: '60 min', label: 'Home Visit' },
  { value: '24 hr', label: 'Reporting' },
  { value: '100%', label: 'Verified Labs' },
]

const tabs = [
  {
    id: 'bundles',
    label: 'Bundle Packages',
    count: labBundles.length,
    eyebrow: 'Health Packages',
    title: 'Popular Lab Test Bundles',
    description:
      'Save up to 60% with our most-booked health packages designed by doctors for complete screening.',
  },
  {
    id: 'single',
    label: 'Single Tests',
    count: labTests.length,
    eyebrow: 'Individual Tests',
    title: 'All Lab Tests',
    description:
      'Pick any single test from our verified catalog. Home sample collection available across major cities.',
  },
]

export const LabTestsPage = ({ onBook }) => {
  const [activeTab, setActiveTab] = useState('bundles')
  const current = tabs.find((t) => t.id === activeTab)

  return (
    <Stack className="gap-12">
      <section className={labCardTokens.heroSurface}>
        <div className={labCardTokens.heroMediaFrame} aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1600&q=80&auto=format&fit=crop"
            alt=""
            loading="eager"
            className={labCardTokens.heroMediaImage}
          />
          <div className={labCardTokens.heroMediaOverlay} />
          <div className={labCardTokens.heroMediaVignette} />
        </div>

        <div className={labCardTokens.heroContent}>
          <span className={labCardTokens.heroEyebrow}>Marham Lab Tests</span>
          <h1 className={labCardTokens.heroTitle}>
            Book lab tests from the comfort of your home
          </h1>
          <p className={labCardTokens.heroDescription}>
            Choose from a wide range of individual tests and curated health bundles. Verified labs, transparent pricing, and trained phlebotomists at your doorstep.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {trustSignals.map((item) => (
              <span key={item.label} className={labCardTokens.trustPill}>
                <span className={labCardTokens.trustIcon}><item.icon /></span>
                {item.label}
              </span>
            ))}
          </div>

          <div className={`mt-8 ${labCardTokens.statStrip}`}>
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className={labCardTokens.statValue}>{stat.value}</span>
                <span className={labCardTokens.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-center">
          <div className={labCardTokens.tabBar} role="tablist">
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={isActive ? labCardTokens.tabActive : labCardTokens.tabInactive}
                >
                  {tab.label}
                  <span className={isActive ? labCardTokens.tabCountActive : labCardTokens.tabCountInactive}>
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10">
          <SectionHeader
            eyebrow={current.eyebrow}
            title={current.title}
            description={current.description}
          />

          {activeTab === 'bundles' ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {labBundles.map((bundle) => (
                <LabBundleCard
                  key={bundle.id}
                  bundle={bundle}
                  onBook={() => onBook?.('bundle', bundle)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {labTests.map((test) => (
                <LabTestCard
                  key={test.id}
                  test={test}
                  onBook={() => onBook?.('test', test)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </Stack>
  )
}
