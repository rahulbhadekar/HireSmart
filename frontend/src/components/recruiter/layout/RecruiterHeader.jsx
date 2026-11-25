import { Link, useLocation } from 'react-router-dom'
import {
  Menu, PanelLeftClose, PanelLeftOpen, Bell, House,
} from 'lucide-react'
import useAuth from '@/hooks/useAuth'
import { getRecruiterPageTitle } from '@/config/recruiterNavigation'
export default function RecruiterHeader({
  collapsed = false,
  onToggleCollapse,
  onOpenMobileSidebar,
  isMobileSidebarOpen = false,
  unreadCount = 0,
}) {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const displayName =
    [user?.first_name, user?.last_name]
      .filter(Boolean).join(' ').trim()
    || user?.username || 'Recruiter'
  const initials = displayName.split(/\s+/).slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase()).join('')
  const buttonClass = `
    relative flex size-10 shrink-0 items-center justify-center
    rounded-xl border border-slate-200 bg-white text-slate-600
    hover:bg-blue-50 hover:text-blue-600
    focus-visible:ring-2 focus-visible:ring-blue-500
  `
  return (
    <header className="flex min-h-18 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 py-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation"
          aria-expanded={isMobileSidebarOpen}
          className={`${buttonClass} lg:hidden`}
        >
          <Menu size={21} />
        </button>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          className={`${buttonClass} hidden lg:flex`}
        >
          {collapsed
            ? <PanelLeftOpen size={20} />
            : <PanelLeftClose size={20} />}
        </button>
        <div className="min-w-0">
          <p className="hidden text-xs text-slate-500 sm:block">
            Recruiter Workspace
          </p>
          <h1 className="truncate text-sm font-bold text-slate-900 sm:text-lg">
            {getRecruiterPageTitle(pathname)}
          </h1>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <Link
          to="/"
          title="Visit website"
          aria-label="Visit website"
          className={`${buttonClass} hidden sm:flex`}
        >
          <House size={19} />
        </Link>
        <Link
          to="/recruiter/notifications"
          aria-label={`Notifications, ${unreadCount} unread`}
          className={buttonClass}
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>
        <Link
          to="/recruiter/profile"
          aria-label="Open recruiter profile"
          className="flex items-center gap-3 rounded-xl p-1 hover:bg-slate-50"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
            {initials || 'R'}
          </div>
          <div className="hidden max-w-40 min-w-0 md:block">
            <p className="truncate text-sm font-semibold text-slate-900">
              {displayName}
            </p>
            <p className="text-xs text-slate-500">Recruiter</p>
          </div>
        </Link>
      </div>
    </header>
  )
}
