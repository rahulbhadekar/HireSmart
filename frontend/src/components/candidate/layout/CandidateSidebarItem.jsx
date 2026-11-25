
import { NavLink } from 'react-router-dom'


function CandidateSidebarItem({
  item,
  collapsed = false,
  onNavigate,
  unreadCount = 0,
}) {
  const Icon = item.icon

  const hasUnreadNotifications =
    Number.isInteger(unreadCount) &&
    unreadCount > 0

  const badgeCount =
    unreadCount > 99 ? '99+' : unreadCount

  const accessibleLabel = hasUnreadNotifications
    ? `${item.label}, ${unreadCount} unread notifications`
    : item.label


  return (
    <NavLink
      to={item.path}
      end={Boolean(item.isPublic)}
      onClick={onNavigate}
      title={collapsed ? accessibleLabel : undefined}
      aria-label={accessibleLabel}

      className={({ isActive }) =>
        [
          'group relative flex min-h-11 items-center',
          'rounded-xl px-3 py-2.5',
          'text-sm font-medium',
          'transition-colors duration-200',
          'focus-visible:outline-none',
          'focus-visible:ring-2',
          'focus-visible:ring-violet-500',
          'focus-visible:ring-offset-2',
          'motion-reduce:transition-none',

          collapsed
            ? 'justify-center'
            : 'gap-3',

          isActive
            ? 'bg-violet-100 text-violet-700'
            : 'text-slate-600 hover:bg-slate-100 hover:text-violet-700',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          {/* Navigation Icon */}
          <span className="relative inline-flex shrink-0">

            <Icon
              size={20}
              strokeWidth={isActive ? 2.3 : 1.8}
              aria-hidden="true"
              className="shrink-0"
            />

            {/* Collapsed Notification Badge */}
            {collapsed && hasUnreadNotifications && (
              <span
                aria-hidden="true"
                className="
                  absolute -right-2.5 -top-2
                  flex min-h-4 min-w-4
                  items-center justify-center
                  rounded-full bg-red-600
                  px-1 text-[9px]
                  font-bold leading-none
                  text-white ring-2 ring-white
                "
              >
                {badgeCount}
              </span>
            )}

          </span>


          {/* Navigation Label */}
          {!collapsed && (
            <span className="min-w-0 flex-1 truncate">
              {item.label}
            </span>
          )}


          {/* Expanded Notification Badge */}
          {!collapsed && hasUnreadNotifications && (
            <span
              aria-hidden="true"
              className="
                mr-1 inline-flex
                min-h-5 min-w-5 shrink-0
                items-center justify-center
                rounded-full bg-red-600
                px-1.5 py-0.5
                text-[10px] font-bold
                leading-none text-white
              "
            >
              {badgeCount}
            </span>
          )}


          {/* Active Route Indicator */}
          {isActive && !collapsed && (
            <span
              aria-hidden="true"
              className="absolute right-0 h-6 w-1 rounded-l-full bg-violet-600"
            />
          )}
        </>
      )}
    </NavLink>
  )
}


export default CandidateSidebarItem
