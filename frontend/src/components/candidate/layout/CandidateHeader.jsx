
import { Link } from 'react-router-dom'

import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
  House,
  BriefcaseBusiness,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import {
  CANDIDATE_LAYOUT_CONFIG,
} from '@/config/candidateNavigation'


function CandidateHeader({
  collapsed = false,
  onToggleCollapse,
  onOpenMobileSidebar,
  isMobileSidebarOpen = false,
}) {
  const { user } = useAuth()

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

  const ToggleIcon = collapsed
    ? PanelLeftOpen
    : PanelLeftClose


  return (
    <header
      className="
        sticky top-0 z-30
        flex shrink-0 items-center
        justify-between gap-3
        border-b border-slate-200
        bg-white/95 px-3
        backdrop-blur-xl
        sm:px-5 lg:px-6
      "

      style={{
        height: CANDIDATE_LAYOUT_CONFIG.headerHeight,
      }}
    >

      {/* Left Header Section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          aria-expanded={isMobileSidebarOpen}
          aria-haspopup="dialog"

          className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-xl border border-slate-200
            text-slate-600
            hover:bg-violet-50
            hover:text-violet-700
            focus-visible:ring-2
            focus-visible:ring-violet-500
            lg:hidden
          "
        >
          <Menu size={22} aria-hidden="true" />
        </button>


        {/* Desktop Sidebar Toggle */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={
            collapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          aria-expanded={!collapsed}
          title={
            collapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }

          className="
            hidden size-10 shrink-0
            items-center justify-center
            rounded-xl border border-slate-200
            text-slate-600
            hover:bg-violet-50
            hover:text-violet-700
            focus-visible:ring-2
            focus-visible:ring-violet-500
            lg:flex
          "
        >
          <ToggleIcon
            size={21}
            aria-hidden="true"
          />
        </button>


        {/* Mobile Brand */}
        <Link
          to="/"
          aria-label="HireSmart home"

          className="
            flex min-w-0 items-center gap-2
            rounded-lg lg:hidden
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "
        >
          <span
            className="
              hidden size-9 shrink-0
              items-center justify-center
              rounded-lg bg-violet-600
              text-white sm:flex
            "
          >
            <BriefcaseBusiness
              size={18}
              aria-hidden="true"
            />
          </span>

          <span
            className="
              truncate text-base font-bold
              tracking-tight text-violet-700
              sm:text-lg
            "
          >
            HireSmart
          </span>
        </Link>


        {/* Desktop Workspace Heading */}
        <div className="hidden min-w-0 lg:block">

          <p
            className="
              truncate text-sm font-semibold
              text-slate-800
            "
          >
            Candidate Workspace
          </p>

          <p
            className="
              truncate text-xs
              text-slate-500
            "
          >
            Build your professional future
          </p>

        </div>
      </div>


      {/* Right Header Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Visit Website */}
        <Link
          to="/"
          title="Visit website"
          aria-label="Visit website"

          className="
            hidden items-center gap-2
            rounded-xl px-3 py-2.5
            text-sm font-medium text-slate-600
            hover:bg-slate-100
            hover:text-violet-700
            focus-visible:ring-2
            focus-visible:ring-violet-500
            xl:flex
          "
        >
          <House size={18} aria-hidden="true" />

          <span>Visit Website</span>
        </Link>


        {/* Notifications */}
        <Link
          to="/candidate/notifications"
          aria-label="Notifications"
          title="Notifications"

          className="
            flex size-10 items-center
            justify-center rounded-xl
            border border-slate-200
            text-slate-600
            hover:bg-violet-50
            hover:text-violet-700
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "
        >
          <Bell size={20} aria-hidden="true" />
        </Link>


        <div
          aria-hidden="true"
          className="
            hidden h-8 w-px
            bg-slate-200 sm:block
          "
        />


        {/* Candidate Profile Shortcut */}
        <Link
          to="/candidate/profile"
          aria-label={`View profile: ${displayName}`}
          title="View your profile"

          className="
            flex items-center gap-2
            rounded-xl p-1
            transition-colors
            hover:bg-violet-50
            focus-visible:ring-2
            focus-visible:ring-violet-500
          "
        >
          <span
            aria-hidden="true"

            className="
              flex size-10 shrink-0
              items-center justify-center
              rounded-full
              border border-violet-200
              bg-violet-100
              text-sm font-bold text-violet-700
            "
          >
            {initials}
          </span>

          <span className="hidden max-w-32 text-left md:block">

            <span
              className="
                block truncate text-sm
                font-semibold text-slate-800
              "
            >
              {displayName}
            </span>

            <span
              className="
                block text-xs text-slate-500
              "
            >
              Candidate
            </span>

          </span>
        </Link>

      </div>
    </header>
  )
}


export default CandidateHeader
