import { useState } from 'react'
import { PageShell } from '@/components/layout'
import { LabTestsPage } from '@/pages/LabTestsPage'
import { BookingPage } from '@/pages/BookingPage'

const App = () => {
  const [view, setView] = useState({ name: 'list' })

  const goToBooking = (kind, item) => {
    setView({ name: 'booking', kind, item })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  const goToList = () => {
    setView({ name: 'list' })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <PageShell>
      {view.name === 'list' ? (
        <LabTestsPage onBook={goToBooking} />
      ) : (
        <BookingPage kind={view.kind} item={view.item} onBack={goToList} />
      )}
    </PageShell>
  )
}

export default App
