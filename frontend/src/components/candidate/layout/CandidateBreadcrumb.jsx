
import {
  Link,
  useLocation,
} from 'react-router-dom'

import {
  House,
  ChevronRight,
} from 'lucide-react'

import {
  getCandidateBreadcrumbs,
} from '@/config/candidateNavigation'


function CandidateBreadcrumb() {
  const { pathname } = useLocation()

  const breadcrumbs =
    getCandidateBreadcrumbs(pathname)


  return (
    <nav
      aria-label="Breadcrumb"
      className="min-w-0"
    >
      <ol
        className="
          flex flex-wrap items-center
          gap-x-2 gap-y-1
          text-sm
        "
      >

        {breadcrumbs.map((item, index) => {
          const isLast =
            index === breadcrumbs.length - 1

          return (
            <li
              key={`${item.label}-${index}`}
              className="
                flex min-w-0
                items-center gap-2
              "
            >

              {index > 0 && (
                <ChevronRight
                  size={14}
                  aria-hidden="true"
                  className="
                    shrink-0 text-slate-400
                  "
                />
              )}


              {isLast || !item.path ? (
                <span
                  aria-current={
                    isLast ? 'page' : undefined
                  }

                  className="
                    break-words font-semibold
                    text-violet-700
                  "
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}

                  className="
                    inline-flex items-center gap-1.5
                    rounded-md text-slate-500
                    transition-colors
                    hover:text-violet-700
                    focus-visible:ring-2
                    focus-visible:ring-violet-500
                    motion-reduce:transition-none
                  "
                >

                  {index === 0 && (
                    <House
                      size={15}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  )}

                  <span>{item.label}</span>

                </Link>
              )}

            </li>
          )
        })}

      </ol>
    </nav>
  )
}


export default CandidateBreadcrumb
