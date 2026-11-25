
import { useEffect, useRef } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  CANDIDATE_LAYOUT_CONFIG,
} from '@/config/candidateNavigation'

import CandidateSidebar from './CandidateSidebar'


function CandidateMobileSidebar({
  isOpen = false,
  onClose,
  unreadCount = 0,
}) {
  const dialogRef = useRef(null)

  const shouldReduceMotion = useReducedMotion()

  const config = CANDIDATE_LAYOUT_CONFIG

  const duration = shouldReduceMotion
    ? 0
    : config.animationDuration


  // Open native modal and manage body scrolling
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    const previousOverflow =
      document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow =
        previousOverflow

      if (dialog.open) {
        dialog.close()
      }
    }
  }, [isOpen])


  // Close drawer when switching to desktop
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const mediaQuery = window.matchMedia(
      `(min-width: ${config.mobileBreakpoint}px)`
    )

    function handleBreakpointChange(event) {
      if (event.matches) {
        onClose?.()
      }
    }

    if (mediaQuery.matches) {
      onClose?.()
      return
    }

    mediaQuery.addEventListener(
      'change',
      handleBreakpointChange
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleBreakpointChange
      )
    }
  }, [
    isOpen,
    onClose,
    config.mobileBreakpoint,
  ])


  // Close on Escape
  function handleCancel(event) {
    event.preventDefault()

    onClose?.()
  }


  return (
    <dialog
      ref={dialogRef}

      aria-label="Candidate mobile navigation"

      onCancel={handleCancel}

      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.()
        }
      }}

      className="
        fixed inset-0 m-0
        h-dvh max-h-none
        w-screen max-w-none
        overflow-hidden
        border-0 bg-transparent p-0
        backdrop:bg-slate-950/50
        backdrop:backdrop-blur-sm
      "
    >

      <AnimatePresence>

        {isOpen && (
          <motion.div
            key="candidate-mobile-sidebar"

            initial={{
              x: shouldReduceMotion
                ? 0
                : '-100%',
            }}

            animate={{
              x: 0,
            }}

            transition={{
              duration,
              ease: 'easeInOut',
            }}

            className="
              h-full w-[300px]
              max-w-[85vw]
              overflow-hidden
              bg-white
              shadow-2xl
            "
          >
            <CandidateSidebar
              isMobile
              collapsed={false}
              onClose={onClose}
              onNavigate={onClose}
              unreadCount={unreadCount}
            />
          </motion.div>
        )}

      </AnimatePresence>

    </dialog>
  )
}


export default CandidateMobileSidebar
