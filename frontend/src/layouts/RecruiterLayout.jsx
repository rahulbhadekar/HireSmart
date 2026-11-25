import { useState, useEffect, useCallback, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import RecruiterSidebar from '@/components/recruiter/layout/RecruiterSidebar'
import RecruiterHeader from '@/components/recruiter/layout/RecruiterHeader'
import RecruiterMobileSidebar from '@/components/recruiter/layout/RecruiterMobileSidebar'
import RecruiterBreadcrumb from '@/components/recruiter/layout/RecruiterBreadcrumb'
import useNotificationCount from '@/hooks/useNotificationCount'
import { RECRUITER_LAYOUT_CONFIG } from '@/config/recruiterNavigation'
import '@/components/recruiter/layout/recruiterLayout.css'
const SIDEBAR_STORAGE_KEY =
  'hiresmart_recruiter_sidebar_collapsed'
function getInitialSidebarState() {
  try {
    const value = localStorage.getItem(SIDEBAR_STORAGE_KEY)
    if (value === 'true') return true
    if (value === 'false') return false
  } catch {
    // Continue with default preference.
  }
  return RECRUITER_LAYOUT_CONFIG.defaultCollapsed
}
function WorkspaceNavigation({
  collapsed,
  onToggleCollapse,
  unreadCount,
}) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] =
    useState(false)
  const handleOpen = useCallback(() => {
    setIsMobileSidebarOpen(true)
  }, [])
  const handleClose = useCallback(() => {
    setIsMobileSidebarOpen(false)
  }, [])
  return (
    <>
      <RecruiterHeader
        collapsed={collapsed}
        onToggleCollapse={onToggleCollapse}
        onOpenMobileSidebar={handleOpen}
        isMobileSidebarOpen={isMobileSidebarOpen}
        unreadCount={unreadCount}
      />
      <RecruiterMobileSidebar
        isOpen={isMobileSidebarOpen}
        onClose={handleClose}
        unreadCount={unreadCount}
      />
    </>
  )
}
export default function RecruiterLayout() {
  const location = useLocation()
  const mainContentRef = useRef(null)
  const unreadCount = useNotificationCount()
  const [collapsed, setCollapsed] = useState(
    getInitialSidebarState
  )
  const handleToggleCollapse = useCallback(() => {
    setCollapsed((previous) => !previous)
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed))
    } catch {
      // Workspace remains usable without localStorage.
    }
  }, [collapsed])
  useEffect(() => {
    mainContentRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [location.pathname])
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-slate-50 text-slate-900">
      <a
        href="#recruiter-main-content"
        onClick={(event) => {
          event.preventDefault()
          mainContentRef.current?.focus()
        }}
        className="sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:not-sr-only focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="hidden h-full min-h-0 shrink-0 lg:flex">
        <RecruiterSidebar
          collapsed={collapsed}
          unreadCount={unreadCount}
        />
      </div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <WorkspaceNavigation
          key={location.key}
          collapsed={collapsed}
          onToggleCollapse={handleToggleCollapse}
          unreadCount={unreadCount}
        />
        <main
          ref={mainContentRef}
          id="recruiter-main-content"
          tabIndex={-1}
          className="recruiter-scrollbar min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain focus:outline-none"
        >
          <div className="mx-auto flex min-h-full w-full max-w-[1600px] flex-col gap-5 px-3 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            <RecruiterBreadcrumb />
            <div className="flex min-w-0 flex-1 flex-col">
              <Outlet />
            </div>
            <footer className="mt-auto border-t border-slate-200 pt-5 text-center">
              <p className="text-xs text-slate-500 sm:text-sm">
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
