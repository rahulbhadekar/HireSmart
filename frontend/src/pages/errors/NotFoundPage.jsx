import { Link } from 'react-router-dom'
import { Home, Search } from 'lucide-react'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">

      <div className="max-w-xl text-center">

        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-ai-light text-ai">
          <Search size={44} />
        </div>

        <h1 className="text-8xl font-extrabold text-ai">
          404
        </h1>

        <h2 className="mt-5 text-3xl font-bold text-heading">
          Page Not Found
        </h2>

        <p className="mt-4 leading-relaxed text-body">
          The page you are looking for may have been moved,
          deleted, or does not exist.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link to="/" className="btn-primary">
            <Home size={18} />
            Back to Home
          </Link>

          <Link to="/jobs" className="btn-secondary">
            Browse Jobs
          </Link>

        </div>

      </div>

    </main>
  )
}

export default NotFoundPage