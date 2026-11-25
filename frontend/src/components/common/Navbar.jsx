
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  BriefcaseBusiness,
  Bell,
  Menu,
  X,
  Plus,
  ArrowRight,
  LoaderCircle,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import ProfileDropdown from '@/components/common/ProfileDropdown'

import {
  publicNavigation,
  getNotificationNavigation,
} from '@/constants/navigation'


function Navbar() {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false)

  const navbarRef = useRef(null)
  const mobileButtonRef = useRef(null)


  // Notification route based on user role
  const notificationNavigation =
    getNotificationNavigation(user?.role)


  // Check whether user is a recruiter
  const isRecruiter =
    isAuthenticated &&
    user?.role === 'RECRUITER'


  // Close mobile menu
  function closeMobileMenu() {
    setMobileMenuOpen(false)
  }


  // Close mobile menu on outside click and Escape
  useEffect(() => {
    if (!mobileMenuOpen) return

    function handleOutsideClick(event) {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        mobileButtonRef.current?.focus()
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
  }, [mobileMenuOpen])


  return (
    <header
      ref={navbarRef}
      className="
        sticky top-0 z-40
        w-full
        border-b border-slate-200/80
        bg-white
        shadow-sm
      "
    >

      {/* Main navbar container */}
      <div
        className="
          mx-auto max-w-350
          px-4 sm:px-6 lg:px-8
        "
      >

        <div
          className="
            flex h-18 items-center
            justify-between gap-4
          "
        >

          {/* HireSmart logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            aria-label="HireSmart home"
            className="flex shrink-0 items-center gap-2.5"
          >

            <div
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl
                bg-linear-to-br
                from-violet-600 to-purple-700
                text-white
                shadow-md shadow-violet-200
              "
            >
              <BriefcaseBusiness size={23} />
            </div>

            <div className="text-xl font-extrabold tracking-tight">

              <span className="text-slate-900">
                Hire
              </span>

              <span className="text-violet-600">
                Smart
              </span>

            </div>

          </Link>


          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-2 lg:flex"
          >

            {publicNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `
                  rounded-lg px-3 py-2
                  text-sm font-medium
                  whitespace-nowrap
                  transition-colors
                  ${
                    isActive
                      ? 'bg-violet-50 text-violet-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-violet-600'
                  }
                `}
              >
                {item.label}
              </NavLink>
            ))}

          </nav>


          {/* Right-side navbar actions */}
          <div className="flex items-center gap-2 sm:gap-3">

            {loading ? (

              /* Authentication loading state */
              <div
                role="status"
                aria-label="Loading account"
                className="flex items-center gap-2 px-2"
              >

                <LoaderCircle
                  size={21}
                  className="animate-spin text-violet-600"
                />

                <span className="hidden text-sm text-slate-500 sm:inline">
                  Loading...
                </span>

              </div>

            ) : isAuthenticated && user ? (

              /* Authenticated user actions */
              <>

                {/* Recruiter-only Post a Job button */}
                {isRecruiter && (
                  <Link
                    to="/recruiter/post-job"
                    className="
                      hidden items-center gap-2
                      rounded-xl bg-violet-600
                      px-4 py-2.5
                      text-sm font-semibold text-white
                      whitespace-nowrap
                      transition-colors
                      hover:bg-violet-700
                      lg:flex
                    "
                  >

                    <Plus size={18} />

                    Post a Job

                  </Link>
                )}


                {/* Notification bell */}
                {notificationNavigation && (
                  <NavLink
                    to={notificationNavigation.path}
                    onClick={closeMobileMenu}
                    aria-label="Notifications"
                    title="Notifications"
                    className={({ isActive }) => `
                      flex h-10 w-10
                      items-center justify-center
                      rounded-xl
                      transition-colors
                      ${
                        isActive
                          ? 'bg-violet-100 text-violet-700'
                          : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                      }
                    `}
                  >
                    <Bell size={21} />
                  </NavLink>
                )}


                {/* Profile dropdown */}
                <ProfileDropdown />

              </>

            ) : (

              /* Guest user actions */
              <div className="hidden items-center gap-3 lg:flex">

                <Link
                  to="/login"
                  className="
                    rounded-xl px-4 py-2.5
                    text-sm font-semibold text-slate-700
                    transition-colors
                    hover:bg-violet-50
                    hover:text-violet-700
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="
                    flex items-center gap-2
                    rounded-xl bg-violet-600
                    px-5 py-2.5
                    text-sm font-semibold text-white
                    shadow-sm
                    transition-colors
                    hover:bg-violet-700
                  "
                >

                  Register

                  <ArrowRight size={16} />

                </Link>

              </div>

            )}


            {/* Mobile menu toggle */}
            <button
              ref={mobileButtonRef}
              type="button"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation'
                  : 'Open navigation'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls={
                mobileMenuOpen
                  ? 'mobile-navigation'
                  : undefined
              }
              onClick={() =>
                setMobileMenuOpen((previous) => !previous)
              }
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-xl text-slate-700
                hover:bg-violet-50
                hover:text-violet-700
                focus-visible:outline-2
                focus-visible:outline-violet-600
                lg:hidden
              "
            >

              {mobileMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}

            </button>

          </div>

        </div>

      </div>


      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="
            max-h-[75vh] overflow-y-auto
            border-t border-slate-100
            bg-white
            px-4 pb-5 pt-3
            shadow-lg
            lg:hidden
          "
        >

          <nav
            aria-label="Mobile navigation"
            className="space-y-1"
          >

            {publicNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={closeMobileMenu}
                className={({ isActive }) => `
                  block rounded-xl
                  px-4 py-3
                  text-sm font-medium
                  transition-colors
                  ${
                    isActive
                      ? 'bg-violet-50 text-violet-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }
                `}
              >
                {item.label}
              </NavLink>
            ))}

          </nav>


          {/* Mobile guest actions */}
          {!loading && !isAuthenticated && (
            <div
              className="
                mt-4 grid grid-cols-2 gap-3
                border-t border-slate-100 pt-4
              "
            >

              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="
                  rounded-xl border border-violet-200
                  px-4 py-3 text-center
                  text-sm font-semibold text-violet-700
                  hover:bg-violet-50
                "
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMobileMenu}
                className="
                  rounded-xl bg-violet-600
                  px-4 py-3 text-center
                  text-sm font-semibold text-white
                  hover:bg-violet-700
                "
              >
                Register
              </Link>

            </div>
          )}


          {/* Mobile recruiter action */}
          {isRecruiter && (
            <div className="mt-4 border-t border-slate-100 pt-4">

              <Link
                to="/recruiter/post-job"
                onClick={closeMobileMenu}
                className="
                  flex items-center justify-center gap-2
                  rounded-xl bg-violet-600
                  px-4 py-3
                  text-sm font-semibold text-white
                  hover:bg-violet-700
                "
              >

                <Plus size={18} />

                Post a Job

              </Link>

            </div>
          )}

        </div>
      )}

    </header>
  )
}


export default Navbar
