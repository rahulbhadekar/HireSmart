import { NavLink } from 'react-router-dom'
export default function RecruiterSidebarItem({
  item,
  collapsed = false,
  onNavigate,
  unreadCount = 0,
}) {
  const Icon = item.icon
  const hasUnread = item.id === 'notifications' && unreadCount > 0
  const label = hasUnread
    ? `${item.label}, ${unreadCount} unread notifications`
    : item.label
  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      aria-label={label}
      title={collapsed ? label : undefined}
      className={({ isActive }) => `
        relative flex min-h-11 items-center rounded-xl
        px-3 py-2.5 text-sm font-medium transition-colors
        focus-visible:ring-2 focus-visible:ring-blue-400
        motion-reduce:transition-none
        ${collapsed ? 'justify-center' : 'gap-3'}
        ${isActive
          ? 'bg-blue-600 text-white shadow-sm'
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
      `}
    >
      <Icon size={20} className="shrink-0" aria-hidden="true" />
      {!collapsed && (
        <>
          <span className="min-w-0 flex-1">{item.label}</span>
          {item.badge && (
            <span className="rounded-md bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-300">
              {item.badge}
            </span>
          )}
        </>
      )}
      {hasUnread && (
        <span className={`rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white ${
          collapsed ? 'absolute right-0 top-0' : ''
        }`}>
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </NavLink>
  )
}
