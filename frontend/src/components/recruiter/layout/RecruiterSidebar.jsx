import { Link, useNavigate } from 'react-router-dom'
import { BriefcaseBusiness, LogOut, X } from 'lucide-react'
import useAuth from '@/hooks/useAuth'
import RecruiterSidebarItem from './RecruiterSidebarItem'
import {
  RECRUITER_NAVIGATION,
  RECRUITER_LAYOUT_CONFIG,
} from '@/config/recruiterNavigation'
import './recruiterLayout.css'
export default function RecruiterSidebar({
  collapsed = false,
  isMobile = false,
  onClose,
  onNavigate,
  unreadCount = 0,
}) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const isCollapsed = !isMobile && collapsed
  const displayName =
    [user?.first_name, user?.last_name]
      .filter(Boolean).join(' ').trim()
    || user?.username || 'Recruiter'
  const initials = displayName.split(/\s+/).slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase()).join('')
  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }
  return (
    <aside
      style={{
        width: isCollapsed
          ? RECRUITER_LAYOUT_CONFIG.collapsedSidebarWidth
          : RECRUITER_LAYOUT_CONFIG.sidebarWidth,
      }}
      className="flex h-full min-h-0 max-w-full shrink-0 flex-col bg-slate-950 text-white transition-[width] duration-200 motion-reduce:transition-none"
    >
      <div className="flex min-h-20 items-center justify-between gap-2 border-b border-slate-800 px-4">
        <Link
          to="/recruiter/dashboard"
          onClick={onNavigate}
          aria-label="HireSmart Recruiter Dashboard"
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600">
            <BriefcaseBusiness size={22} aria-hidden="true" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="text-xl font-bold tracking-tight">
                Hire<span className="text-blue-400">Smart</span>
              </p>
              <p className="text-[10px] font-medium text-slate-400">
                RECRUITER WORKSPACE
              </p>
            </div>
          )}
        </Link>
        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"
          >
            <X size={20} />
          </button>
        )}
      </div>
      <nav
        aria-label="Recruiter navigation"
        className="recruiter-scrollbar min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5"
      >
        {RECRUITER_NAVIGATION.map((group) => (
          <section key={group.id}>
            {!isCollapsed && (
              <h2 className="mb-2 px-3 text-[10px] font-bold tracking-widest text-slate-400">
                {group.title}
              </h2>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <RecruiterSidebarItem
                  key={item.id}
                  item={item}
                  collapsed={isCollapsed}
                  onNavigate={onNavigate}
                  unreadCount={unreadCount}
                />
              ))}
            </div>
          </section>
        ))}
      </nav>
      <div className="space-y-3 border-t border-slate-800 p-3">
        <Link
          to="/recruiter/profile"
          onClick={onNavigate}
          aria-label="Recruiter profile"
          className={`flex items-center rounded-xl bg-slate-900 p-2 ${
            isCollapsed ? 'justify-center' : 'gap-3'
          }`}
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-sm font-bold text-blue-300">
            {initials || 'R'}
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {displayName}
              </p>
              <p className="text-xs text-slate-400">
                Recruiter Account
              </p>
            </div>
          )}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          title={isCollapsed ? 'Logout' : undefined}
          className={`flex w-full items-center rounded-xl p-3 text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 ${
            isCollapsed ? 'justify-center' : 'gap-3'
          }`}
        >
          <LogOut size={20} aria-hidden="true" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
