import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, House } from 'lucide-react'
import { getRecruiterBreadcrumbs } from '@/config/recruiterNavigation'
export default function RecruiterBreadcrumb() {
  const { pathname } = useLocation()
  const breadcrumbs = getRecruiterBreadcrumbs(pathname)
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <li>
          <Link
            to="/"
            aria-label="Home"
            className="text-slate-400 hover:text-blue-600"
          >
            <House size={16} />
          </Link>
        </li>
        {breadcrumbs.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-2"
          >
            <ChevronRight size={14} className="text-slate-300" aria-hidden="true" />
            {item.path ? (
              <Link
                to={item.path}
                className="font-medium text-slate-500 hover:text-blue-600"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-slate-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
