import Counter from '@/components/counter'
import { getServerConfig } from '@/lib/env'

export default function Home() {
  const { appName } = getServerConfig()

  return (
    <main className="page-shell">
      <section className="content">
        <p className="eyebrow">Next.js 16</p>
        <h1>{appName}</h1>
        <p className="description">
          A minimal App Router foundation with server components, a client interaction, and a health-check route.
        </p>
        <Counter />
        <a className="health-link" href="/api/health">
          Check application health
        </a>
      </section>
    </main>
  )
}
