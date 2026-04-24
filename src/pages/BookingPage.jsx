import { useMemo, useState } from 'react'
import { APIProvider } from '@vis.gl/react-google-maps'
import { Card, Button } from '@/components/core'
import { Stack } from '@/components/layout'
import { BookingMap } from '@/components/reusable/BookingMap'
import { bookingTokens } from '@/theme'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

// ── icons ─────────────────────────────────────────
const Icon = {
  Tag: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M20 13L11 4H4v7l9 9 7-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" />
    </svg>
  ),
  User: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  Pin: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M12 22s8-7 8-13a8 8 0 1 0-16 0c0 6 8 13 8 13Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Calendar: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Back: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Plus: () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
}

// ── helpers ───────────────────────────────────────
const buildDates = () => {
  const out = []
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const label =
      i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' })
    const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    out.push({ id: d.toISOString().slice(0, 10), label, date })
  }
  return out
}

const buildTimes = () => {
  const slots = []
  for (let h = 8; h < 18; h++) {
    for (const m of [0, 30]) {
      const hr12 = h > 12 ? h - 12 : h
      const ampm = h >= 12 ? 'PM' : 'AM'
      slots.push(`${hr12}:${m.toString().padStart(2, '0')} ${ampm}`)
    }
  }
  return slots
}

// ── sub-components ────────────────────────────────
const SummarySidebar = ({ kind, item, count, rackPrice }) => (
  <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
    <div className={bookingTokens.summaryCard}>
      <div className={bookingTokens.summaryHead}>
        <span className={bookingTokens.sectionLabel}>Your Selection</span>
        <span className={bookingTokens.summaryCount}>
          {count} {count === 1 ? 'test' : 'tests'}
        </span>
      </div>
      <span className={bookingTokens.summaryName}>{item.name}</span>
      <span className={bookingTokens.summaryRack}>
        {kind === 'bundle' ? 'Package price' : 'Rack rate'}
      </span>
      <span className={bookingTokens.summaryPrice}>
        PKR {rackPrice.toLocaleString()}
      </span>
    </div>
  </aside>
)

const Field = ({ icon, label, required, children }) => (
  <div className="flex flex-col gap-2">
    <label className={bookingTokens.fieldLabel}>
      <span className={bookingTokens.fieldLabelIcon}>{icon}</span>
      {label}
      {required && <span className={bookingTokens.fieldRequired}>*</span>}
    </label>
    {children}
  </div>
)

// ── page ──────────────────────────────────────────
export const BookingPage = ({ kind, item, onBack }) => {
  const count = kind === 'bundle' ? item.includedCount : 1
  const rackPrice = kind === 'bundle' ? item.originalPrice : item.originalPrice
  const payablePrice = item.price

  const dates = useMemo(() => buildDates(), [])
  const times = useMemo(() => buildTimes(), [])

  const [discountCode, setDiscountCode] = useState('')
  const [discountApplied, setDiscountApplied] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [location, setLocation] = useState(null)
  const [selectedDate, setSelectedDate] = useState(dates[0].id)
  const [selectedTime, setSelectedTime] = useState('')
  const [showOptional, setShowOptional] = useState(false)
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const canSubmit =
    fullName.trim() &&
    phone.trim().length >= 10 &&
    address.trim() &&
    location &&
    selectedDate &&
    selectedTime

  const handleConfirm = () => {
    if (!canSubmit) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Stack className="gap-6">
        <button type="button" onClick={onBack} className={bookingTokens.backLink}>
          <Icon.Back /> Back to lab tests
        </button>
        <div className={bookingTokens.successBanner}>
          <h2 className={bookingTokens.successTitle}>Booking confirmed</h2>
          <p className={bookingTokens.successText}>
            We've received your booking for <strong>{item.name}</strong>. Our rider will reach you on{' '}
            {dates.find((d) => d.id === selectedDate)?.label} at {selectedTime}.
          </p>
          <div className="mt-4">
            <Button variant="primary" size="md" onClick={onBack}>
              Book another test
            </Button>
          </div>
        </div>
      </Stack>
    )
  }

  return (
    <APIProvider apiKey={API_KEY} libraries={['places']}>
      <Stack className="gap-6">
        <button type="button" onClick={onBack} className={bookingTokens.backLink}>
          <Icon.Back /> Back to lab tests
        </button>

        <div className={bookingTokens.page}>
          <SummarySidebar kind={kind} item={item} count={count} rackPrice={rackPrice} />

          <div className="flex flex-col gap-6">
            {/* Discount */}
            <Card>
              <label className={bookingTokens.fieldLabel}>
                <span className={bookingTokens.fieldLabelIcon}><Icon.Tag /></span>
                Discount Code
              </label>
              <div className={bookingTokens.discountRow}>
                <input
                  type="text"
                  placeholder="Enter code"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className={bookingTokens.fieldInput}
                />
                <Button
                  variant={discountCode ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => setDiscountApplied(Boolean(discountCode))}
                >
                  {discountApplied ? 'Applied' : 'Apply'}
                </Button>
              </div>
            </Card>

            {/* Patient details */}
            <Card>
              <span className={bookingTokens.sectionLabel}>Patient Details</span>
              <Field icon={<Icon.User />} label="Full Name" required>
                <input
                  type="text"
                  placeholder="Patient full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={bookingTokens.fieldInput}
                />
              </Field>
              <Field icon={<Icon.Phone />} label="Phone" required>
                <input
                  type="tel"
                  placeholder="03XX-XXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={bookingTokens.fieldInput}
                />
              </Field>
              <Field icon={<Icon.Pin />} label="Address" required>
                <textarea
                  placeholder="Full address for sample collection"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={bookingTokens.fieldTextarea}
                />
              </Field>
            </Card>

            {/* Map */}
            <Card>
              <span className={bookingTokens.sectionTitle}>
                <Icon.Pin /> Pin Location for Rider
              </span>
              <BookingMap location={location} onLocationChange={setLocation} />
            </Card>

            {/* Date */}
            <Card>
              <span className={bookingTokens.sectionTitle}>
                <Icon.Calendar /> Preferred Date
              </span>
              <div className={bookingTokens.dateRow}>
                {dates.map((d) => {
                  const isActive = selectedDate === d.id
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDate(d.id)}
                      className={isActive ? bookingTokens.dateChipActive : bookingTokens.dateChip}
                    >
                      <span className={bookingTokens.dateChipLabel}>{d.label}</span>
                      <span className={bookingTokens.dateChipDate}>{d.date}</span>
                    </button>
                  )
                })}
              </div>
            </Card>

            {/* Time */}
            <Card>
              <span className={bookingTokens.sectionTitle}>
                <Icon.Clock /> Preferred Time
              </span>
              <div className={bookingTokens.timeGrid}>
                {times.map((t) => {
                  const isActive = selectedTime === t
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={isActive ? bookingTokens.timeChipActive : bookingTokens.timeChip}
                    >
                      {t}
                    </button>
                  )
                })}
              </div>
            </Card>

            {/* Optional */}
            <div>
              {!showOptional ? (
                <button
                  type="button"
                  onClick={() => setShowOptional(true)}
                  className={bookingTokens.toggleOptional}
                >
                  <Icon.Plus /> Add age, gender & notes (optional)
                </button>
              ) : (
                <Card>
                  <span className={bookingTokens.sectionLabel}>Additional Info</span>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field icon={<Icon.User />} label="Age">
                      <input
                        type="number"
                        placeholder="e.g. 32"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className={bookingTokens.fieldInput}
                      />
                    </Field>
                    <Field icon={<Icon.User />} label="Gender">
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className={bookingTokens.fieldInput}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>
                  </div>
                  <Field icon={<Icon.Pin />} label="Notes">
                    <textarea
                      placeholder="Any special instructions for the rider"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={bookingTokens.fieldTextarea}
                    />
                  </Field>
                </Card>
              )}
            </div>

            {/* Confirm */}
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!canSubmit}
              className={`${bookingTokens.confirmBtn} ${!canSubmit ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <span>Confirm Booking</span>
              <span className={bookingTokens.confirmBtnPrice}>
                PKR {payablePrice.toLocaleString()} →
              </span>
            </button>
          </div>
        </div>
      </Stack>
    </APIProvider>
  )
}
