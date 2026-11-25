
import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react'

import {
  Outlet,
  useLocation,
} from 'react-router-dom'

import CandidateSidebar from '@/components/candidate/layout/CandidateSidebar'

import CandidateMobileSidebar from '@/components/candidate/layout/CandidateMobileSidebar'

import CandidateHeader from '@/components/candidate/layout/CandidateHeader'

import CandidateBreadcrumb from '@/components/candidate/layout/CandidateBreadcrumb'

import useNotificationCount from '@/hooks/useNotificationCount'

import {
  CANDIDATE_LAYOUT_CONFIG,
} from '@/config/candidateNavigation'

import '@/components/candidate/layout/candidateLayout.css'


// Local workspace preference
const SIDEBAR_STORAGE_KEY =
  'hiresmart_candidate_sidebar_collapsed'


// Read saved sidebar preference
function getInitialSidebarState() {
  try {
    const savedValue = localStorage.getItem(
      SIDEBAR_STORAGE_KEY
    )

    if (savedValue === 'true') {
      return true
    }

    if (savedValue === 'false') {
      return false
    }

  } catch {
    // Continue with default if storage is unavailable.
  }

  return CANDIDATE_LAYOUT_CONFIG.defaultCollapsed
}


// Route-aware mobile navigation
function WorkspaceNavigation({
  collapsed,
  onToggleCollapse,
  unreadCount,
}) {
  const [
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
  ] = useState(false)


  const handleOpenMobileSidebar = useCallback(() => {
    setIsMobileSidebarOpen(true)
  }, [])


  const handleCloseMobileSidebar = useCallback(() => {
    setIsMobileSidebarOpen(false)
  }, [])


  return (
    <>
      <CandidateHeader
        collapsed={collapsed}
        onToggleCollapse={onToggleCollapse}
        onOpenMobileSidebar={handleOpenMobileSidebar}
        isMobileSidebarOpen={isMobileSidebarOpen}
      />

      <CandidateMobileSidebar
        isOpen={isMobileSidebarOpen}
        onClose={handleCloseMobileSidebar}
        unreadCount={unreadCount}
      />
    </>
  )
}


function CandidateLayout() {
  const location = useLocation()

  const mainContentRef = useRef(null)

  // Central notification count
  const unreadCount = useNotificationCount()


  // Desktop sidebar preference
  const [collapsed, setCollapsed] = useState(
    getInitialSidebarState
  )


  // Toggle desktop sidebar
  const handleToggleCollapse = useCallback(() => {
    setCollapsed((previous) => !previous)
  }, [])


  // Persist sidebar preference
  useEffect(() => {
    try {
      localStorage.setItem(
        SIDEBAR_STORAGE_KEY,
        String(collapsed)
      )

    } catch {
      // Workspace remains usable without localStorage.
    }
  }, [collapsed])


  // Reset main content scroll when pathname changes
  useEffect(() => {
    mainContentRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [location.pathname])


  return (
    <div
      className="
        flex h-dvh min-h-0
        overflow-hidden bg-slate-50
        text-slate-900
      "
    >

      {/* Keyboard Skip Link */}
      <a
        href="#candidate-main-content"

        onClick={(event) => {
          event.preventDefault()
          mainContentRef.current?.focus()
        }}

        className="
          sr-only
          focus:absolute focus:left-4
          focus:top-4 focus:z-50
          focus:not-sr-only
          focus:rounded-lg
          focus:bg-violet-700
          focus:px-4 focus:py-3
          focus:text-white
        "
      >
        Skip to main content
      </a>


      {/* Persistent Desktop Sidebar */}
      <div
        className="
          hidden h-full min-h-0
          shrink-0 lg:flex
        "
      >
        <CandidateSidebar
          collapsed={collapsed}
          unreadCount={unreadCount}
        />
      </div>


      {/* Main Workspace Area */}
      <div
        className="
          flex min-h-0 min-w-0
          flex-1 flex-col
        "
      >

        {/* Route-aware Header and Mobile Drawer */}
        <WorkspaceNavigation
          key={location.key}
          collapsed={collapsed}
          onToggleCollapse={handleToggleCollapse}
          unreadCount={unreadCount}
        />


        {/* Scrollable Main Content */}
        <main
          ref={mainContentRef}
          id="candidate-main-content"
          tabIndex={-1}

          className="
            candidate-scrollbar
            min-h-0 min-w-0 flex-1
            overflow-y-auto
            overscroll-contain
            focus:outline-none
          "
        >
          <div
            className="
              mx-auto flex min-h-full
              w-full max-w-[1600px]
              flex-col gap-5
              px-3 py-5
              sm:px-6 sm:py-6
              lg:px-8 lg:py-8
            "
          >

            {/* Dynamic Breadcrumb */}
            <CandidateBreadcrumb />


            {/* Nested Candidate Pages */}
            <div className="flex min-w-0 flex-1 flex-col">

              <Outlet />

            </div>


            {/* Minimal Workspace Footer */}
            <footer
              className="
                mt-auto border-t
                border-slate-200
                pt-5 text-center
              "
            >
              <p
                className="
                  text-xs text-slate-500
                  sm:text-sm
                "
              >
                &copy; {new Date().getFullYear()} HireSmart.
                All rights reserved.
              </p>
            </footer>

          </div>
        </main>

      </div>
    </div>
  )
}


export default CandidateLayout
