import { useEffect, useRef } from 'react'
import RecruiterSidebar from './RecruiterSidebar'
import { RECRUITER_LAYOUT_CONFIG } from '@/config/recruiterNavigation'
export default function RecruiterMobileSidebar({
  isOpen = false,
  onClose,
  unreadCount = 0,
}) {
  const dialogRef = useRef(null)
  useEffect(() => {
    if (!isOpen) return
    const dialog = dialogRef.current
    if (!dialog) return
    const mediaQuery = window.matchMedia(
      `(min-width: ${RECRUITER_LAYOUT_CONFIG.mobileBreakpoint}px)`
    )
    if (mediaQuery.matches) {
      onClose()
      return
    }
    const previousOverflow = document.body.style.overflow
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    function handleBreakpoint(event) {
      if (event.matches) onClose()
    }
    mediaQuery.addEventListener('change', handleBreakpoint)
    return () => {
      mediaQuery.removeEventListener('change', handleBreakpoint)
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onClose])
  if (!isOpen) return null
  return (
    <dialog
      ref={dialogRef}
      aria-label="Recruiter mobile navigation"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[280px] max-w-[85vw] border-0 bg-slate-950 p-0 backdrop:bg-slate-950/60"
    >
      <RecruiterSidebar
        isMobile
        onClose={onClose}
        onNavigate={onClose}
        unreadCount={unreadCount}
      />
    </dialog>
  )
}
