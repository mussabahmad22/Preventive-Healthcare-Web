import {
  Button,
  Card,
  Divider,
  IconButton,
  Input,
  Skeleton,
  Spinner,
} from '@/components/core'
import { Stack } from '@/components/layout'
import { SectionHeader } from '@/components/reusable'

const metrics = [
  { value: '99.9%', label: 'System availability target' },
  { value: '<200ms', label: 'Interaction performance target' },
  { value: 'A+ UX', label: 'Accessible-first component baseline' },
]

const colorVariants = [
  { label: 'Primary', variant: 'primary' },
  { label: 'Secondary', variant: 'secondary' },
  { label: 'Success', variant: 'success' },
  { label: 'Warning', variant: 'warning' },
  { label: 'Danger', variant: 'danger' },
  { label: 'Info', variant: 'info' },
  { label: 'Outline', variant: 'outline' },
  { label: 'Ghost', variant: 'ghost' },
]

const sizeVariants = ['xs', 'sm', 'md', 'lg', 'xl']

export const HomePage = () => (
  <Stack>
    <Button variant="secondary" size="xl" themeMode="light">
      Launch Dashboard
    </Button>
    <section className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-cyan-50 p-6 shadow-[0_20px_55px_rgba(139,92,246,0.15)] md:p-9">
      <SectionHeader
        eyebrow="Preventive Healthcare UI Starter"
        title="Professional React foundation for healthcare products"
        description="A maintainable front-end system with reusable components, strict structure, and centralized design tokens for high-scale product teams."
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <Button>
          Launch Dashboard
        </Button>
        <Button variant="outline">View Components</Button>
        <IconButton icon="+" label="Create Patient" />
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {metrics.map((metric) => (
          <article
            className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm backdrop-blur"
            key={metric.label}
          >
            <p className="text-2xl font-bold tracking-tight text-slate-900">{metric.value}</p>
            <p className="mt-1 text-sm text-slate-600">{metric.label}</p>
          </article>
        ))}
      </div>
    </section>

    <Card
      title="Button Color Variations"
      subtitle="Professional color states that can be reused across modules"
    >
      <div className="flex flex-wrap gap-3">
        {colorVariants.map((item) => (
          <Button key={item.label} variant={item.variant}>
            {item.label}
          </Button>
        ))}
      </div>
      <Divider />
      <div className="flex flex-wrap gap-3">
        {sizeVariants.map((size) => (
          <Button key={size} size={size} variant="secondary">
            {size.toUpperCase()} Button
          </Button>
        ))}
      </div>
      <div className="max-w-xl">
        <Input
          id="search"
          label="Search patient"
          placeholder="Search by name, ID, or phone number"
        />
      </div>
    </Card>

    <Card
      title="Core Component Preview"
      subtitle="Ready-to-scale cards, loading states, and dashboard blocks"
      variant="outlined"
    >
      <div className="grid gap-3 md:grid-cols-3">
        <article className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">Appointments</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">1,284</p>
          <p className="mt-1 text-sm text-slate-600">+18% growth this month</p>
        </article>
        <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Screenings</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">892</p>
          <p className="mt-1 text-sm text-slate-600">High-risk patients tracked</p>
        </article>
        <article className="rounded-2xl border border-sky-200 bg-sky-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Notifications</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">54</p>
          <p className="mt-1 text-sm text-slate-600">Pending care reminders</p>
        </article>
      </div>
      <Divider />
      <div className="flex items-center gap-3">
        <Skeleton className="h-4 w-52" />
        <span className="inline-flex items-center gap-2 text-sm text-slate-600">
          <Spinner />
          Preparing scalable modules...
        </span>
      </div>
    </Card>
  </Stack>
)
