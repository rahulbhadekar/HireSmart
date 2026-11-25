import { Construction, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function PlaceholderPage({ title, description }) {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-background px-6">
      <div className="app-card w-full max-w-lg text-center">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-ai-light text-ai">
          <Construction size={36} />
        </div>

        <h1 className="text-3xl font-bold text-heading">
          {title}
        </h1>

        <p className="mt-4 text-body">
          {description}
        </p>

        <p className="mt-3 text-sm text-muted">
          This page is currently under development.
        </p>

        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

      </div>
    </main>
  )
}

export default PlaceholderPage