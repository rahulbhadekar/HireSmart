
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  ChevronDown,
  LogOut,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import {
  getProfileNavigation,
} from '@/constants/navigation'


function ProfileDropdown() {
  const { user, logout } = useAuth()

  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false)

  const dropdownRef = useRef(null)
  const triggerRef = useRef(null)


  // Get authenticated user's display name
  const fullName =
    [user?.first_name, user?.last_name]
      .filter(Boolean)
      .join(' ')
      .trim() ||
    user?.username ||
    'User'


  // Generate profile initials
  const initials = fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0).toUpperCase())
    .join('')


  // Format user role
  const roleLabel =
    user?.role === 'CANDIDATE'
      ? 'Candidate'
      : user?.role === 'RECRUITER'
        ? 'Recruiter'
        : 'User'


  // Get role-based navigation links
  const navigation = getProfileNavigation(user?.role)


  // Close dropdown on outside click and Escape
  useEffect(() => {
    if (!isOpen) return

    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    )

    document.addEventListener(
      'keydown',
      handleEscape
    )

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      )

      document.removeEventListener(
        'keydown',
        handleEscape
      )
    }
  }, [isOpen])


  // Logout authenticated user
  function handleLogout() {
    setIsOpen(false)

    logout()

    navigate('/', { replace: true })
  }


  if (!user) return null


  return (
    <div
      ref={dropdownRef}
      className="relative"
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setIsOpen(false)
        }
      }}
    >

      {/* Profile dropdown trigger */}
      <button
        ref={triggerRef}
        type="button"
        aria-label="Account navigation"
        aria-expanded={isOpen}
        aria-controls={
          isOpen ? 'profile-dropdown' : undefined
        }
        onClick={() => setIsOpen((previous) => !previous)}
        className="
          flex items-center gap-2
          rounded-xl p-1.5
          transition-colors
          hover:bg-slate-50
          focus-visible:outline-2
          focus-visible:outline-violet-600
        "
      >

        {/* Profile avatar */}
        <span
          className="
            flex h-10 w-10
            shrink-0 items-center justify-center
            rounded-full
            bg-violet-100
            text-sm font-bold text-violet-700
            ring-2 ring-white
          "
        >
          {initials}
        </span>

        {/* Name and role */}
        <span className="hidden text-left xl:block">

          <span
            className="
              block max-w-36 truncate
              text-sm font-semibold text-slate-800
            "
          >
            {fullName}
          </span>

          <span className="block text-xs text-slate-500">
            {roleLabel}
          </span>

        </span>

        <ChevronDown
          size={16}
          className={`
            text-slate-500
            transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `}
        />

      </button>


      {/* Dropdown panel */}
      {isOpen && (
        <div
          id="profile-dropdown"
          className="
            absolute right-0 top-full z-50
            mt-3 w-72 max-w-[85vw]
            max-h-[70vh] overflow-y-auto
            rounded-2xl
            border border-slate-200
            bg-white
            shadow-xl shadow-slate-200/60
          "
        >

          {/* User information */}
          <div className="border-b border-slate-100 p-4">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-violet-100
                  text-lg font-bold text-violet-700
                "
              >
                {initials}
              </div>

              <div className="min-w-0 flex-1">

                <p className="truncate font-semibold text-slate-900">
                  {fullName}
                </p>

                <p className="truncate text-xs text-slate-500">
                  {user.email}
                </p>

                <span
                  className="
                    mt-1.5 inline-flex
                    rounded-full bg-violet-50
                    px-2.5 py-1
                    text-xs font-medium text-violet-700
                  "
                >
                  {roleLabel}
                </span>

              </div>

            </div>

          </div>


          {/* Role-based navigation */}
          <nav
            aria-label="Profile navigation"
            className="space-y-1 p-2"
          >

            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="
                    flex items-center gap-3
                    rounded-xl px-3 py-2.5
                    text-sm font-medium text-slate-600
                    transition-colors
                    hover:bg-violet-50
                    hover:text-violet-700
                    focus-visible:bg-violet-50
                    focus-visible:outline-2
                    focus-visible:outline-violet-600
                  "
                >

                  <Icon size={18} />

                  <span>{item.label}</span>

                </Link>
              )
            })}

          </nav>


          {/* Logout button */}
          <div className="border-t border-slate-100 p-2">

            <button
              type="button"
              onClick={handleLogout}
              className="
                flex w-full items-center gap-3
                rounded-xl px-3 py-2.5
                text-sm font-semibold text-red-600
                transition-colors
                hover:bg-red-50
                focus-visible:outline-2
                focus-visible:outline-red-600
              "
            >

              <LogOut size={18} />

              <span>Logout</span>

            </button>

          </div>

        </div>
      )}

    </div>
  )
}


export default ProfileDropdown
