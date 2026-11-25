
import { Link, useNavigate } from 'react-router-dom'

import {
  BriefcaseBusiness,
  LogOut,
  X,
} from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import useAuth from '@/hooks/useAuth'

import {
  candidateNavigationGroups,
  CANDIDATE_LAYOUT_CONFIG,
} from '@/config/candidateNavigation'

import CandidateSidebarItem from './CandidateSidebarItem'

import './candidateLayout.css'


function CandidateSidebar({
  collapsed = false,
  onNavigate,
  isMobile = false,
  onClose,
  unreadCount = 0,
}) {
  const { user, logout } = useAuth()

  const navigate = useNavigate()

  const shouldReduceMotion = useReducedMotion()

  const config = CANDIDATE_LAYOUT_CONFIG

  const isCollapsed = !isMobile && collapsed


  // Candidate display information
  const fullName = [
    user?.first_name,
    user?.last_name,
  ]
    .filter(Boolean)
    .join(' ')
    .trim()

  const displayName =
    fullName ||
    user?.username ||
    'Candidate'

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('') || 'C'


  // Logout handler
  function handleLogout() {
    logout()

    onNavigate?.()

    navigate('/', {
      replace: true,
    })
  }


  return (
    <motion.aside
      aria-label="Candidate workspace sidebar"

      initial={false}

      animate={{
        width: isMobile
          ? '100%'
          : isCollapsed
            ? config.collapsedSidebarWidth
            : config.sidebarWidth,
      }}

      transition={{
        duration: shouldReduceMotion
          ? 0
          : config.animationDuration,

        ease: 'easeInOut',
      }}

      className="
        flex h-full min-h-0 shrink-0
        flex-col overflow-hidden
        border-r border-slate-200
        bg-white
      "
    >

      {/* Sidebar Brand */}
      <div
        className={`
          flex shrink-0 items-center
          border-b border-slate-100
          ${isCollapsed
            ? 'justify-center px-2'
            : 'justify-between gap-2 px-4'
          }
        `}

        style={{
          minHeight: config.headerHeight,
        }}
      >
        <Link
          to="/"
          onClick={onNavigate}
          aria-label="HireSmart home"
          title={isCollapsed ? 'HireSmart Home' : undefined}

          className="
            flex min-w-0 items-center gap-3
            rounded-lg
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "
        >
          <span
            className="
              flex size-10 shrink-0
              items-center justify-center
              rounded-xl
              bg-linear-to-br
              from-violet-600 to-indigo-600
              text-white
              shadow-sm shadow-violet-200
            "
          >
            <BriefcaseBusiness
              size={21}
              aria-hidden="true"
            />
          </span>

          {!isCollapsed && (
            <span className="min-w-0">

              <span
                className="
                  block truncate text-lg
                  font-bold tracking-tight
                  text-violet-700
                "
              >
                HireSmart
              </span>

              <span
                className="
                  block truncate text-[10px]
                  font-medium uppercase
                  tracking-wider text-slate-500
                "
              >
                Candidate Portal
              </span>

            </span>
          )}
        </Link>


        {/* Mobile Close Button */}
        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"

            className="
              flex size-9 shrink-0
              items-center justify-center
              rounded-lg text-slate-500
              hover:bg-slate-100
              hover:text-slate-900
              focus-visible:ring-2
              focus-visible:ring-violet-500
            "
          >
            <X size={21} aria-hidden="true" />
          </button>
        )}
      </div>


      {/* Scrollable Navigation */}
      <nav
        aria-label="Candidate navigation"

        className={`
          candidate-scrollbar
          min-h-0 flex-1
          overflow-y-auto overflow-x-hidden
          overscroll-contain
          ${isCollapsed ? 'px-2' : 'px-3'}
          py-4
        `}
      >
        <div className="space-y-5">

          {candidateNavigationGroups.map((group) => (
            <section
              key={group.id}
              aria-label={group.label}
            >
              {!isCollapsed ? (
                <h2
                  className="
                    mb-2 px-3
                    text-[10px] font-bold
                    uppercase tracking-widest
                    text-slate-500
                  "
                >
                  {group.label}
                </h2>
              ) : (
                <div
                  aria-hidden="true"
                  className="mx-2 mb-3 border-t border-slate-200"
                />
              )}

              <div className="space-y-1">

                {group.items.map((item) => (
                  <CandidateSidebarItem
                    key={item.id}
                    item={item}
                    collapsed={isCollapsed}
                    onNavigate={onNavigate}
                    unreadCount={
                      item.path
                        .replace(/\/+$/, '')
                        .split('/')
                        .pop() === 'notifications'
                        ? unreadCount
                        : 0
                    }
                  />
                ))}

              </div>
            </section>
          ))}

        </div>
      </nav>


      {/* Candidate Account Section */}
      <div
        className={`
          shrink-0 space-y-2
          border-t border-slate-200
          bg-white py-3
          ${isCollapsed ? 'px-2' : 'px-3'}
        `}
      >
        <Link
          to="/candidate/profile"
          onClick={onNavigate}
          aria-label={`View profile: ${displayName}`}
          title={isCollapsed ? displayName : undefined}

          className={`
            flex items-center
            rounded-xl py-2.5
            transition-colors
            hover:bg-violet-50
            focus-visible:ring-2
            focus-visible:ring-violet-500
            ${isCollapsed
              ? 'justify-center'
              : 'gap-3 px-2'
            }
          `}
        >
          <span
            aria-hidden="true"

            className="
              flex size-10 shrink-0
              items-center justify-center
              rounded-full bg-violet-100
              text-sm font-bold
              text-violet-700
            "
          >
            {initials}
          </span>


          {!isCollapsed && (
            <span className="min-w-0 flex-1">

              <span
                className="
                  block truncate
                  text-sm font-semibold
                  text-slate-800
                "
              >
                {displayName}
              </span>

              <span
                className="
                  block truncate
                  text-xs text-slate-500
                "
              >
                Candidate Account
              </span>

            </span>
          )}
        </Link>


        {/* Logout Button */}
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          title={isCollapsed ? 'Logout' : undefined}

          className={`
            flex w-full items-center
            rounded-xl px-3 py-3
            text-sm font-medium
            text-red-600
            transition-colors
            hover:bg-red-50
            focus-visible:ring-2
            focus-visible:ring-red-500
            motion-reduce:transition-none
            ${isCollapsed
              ? 'justify-center'
              : 'gap-3'
            }
          `}
        >
          <LogOut
            size={19}
            aria-hidden="true"
            className="shrink-0"
          />

          {!isCollapsed && (
            <span>Logout</span>
          )}
        </button>

      </div>
    </motion.aside>
  )
}


export default CandidateSidebar
