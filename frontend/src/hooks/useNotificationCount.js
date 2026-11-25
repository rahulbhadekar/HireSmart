
import { useEffect, useState } from 'react'

import {
  getUnreadCount,
} from '@/services/notificationService'

// ==========================================
// Notification Configuration
// ==========================================

const REFRESH_INTERVAL = 30000

const NOTIFICATION_UPDATE_EVENT =
  'hiresmart:notifications-updated'

// ==========================================
// Notification Count Hook
// ==========================================

function useNotificationCount() {
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    let active = true
    let controller = null

    // Fetch unread notification count
    async function refreshCount() {
      controller?.abort()

      const requestController = new AbortController()

      controller = requestController

      try {
        const data = await getUnreadCount({
          signal: requestController.signal,
        })

        if (
          active &&
          !requestController.signal.aborted
        ) {
          setUnreadCount(data.unread_count)
        }
      } catch {
        // Preserve the last successful count
        // when the API is temporarily unavailable.
      }
    }

    // Refresh when the browser tab becomes visible
    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        refreshCount()
      }
    }

    // Initial notification count
    refreshCount()

    // Automatic polling
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        refreshCount()
      }
    }, REFRESH_INTERVAL)

    // Listen for notification updates
    window.addEventListener(
      NOTIFICATION_UPDATE_EVENT,
      refreshCount
    )

    // Refresh when the window receives focus
    window.addEventListener(
      'focus',
      refreshCount
    )

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange
    )

    // Cleanup
    return () => {
      active = false

      controller?.abort()

      window.clearInterval(intervalId)

      window.removeEventListener(
        NOTIFICATION_UPDATE_EVENT,
        refreshCount
      )

      window.removeEventListener(
        'focus',
        refreshCount
      )

      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      )
    }
  }, [])

  return unreadCount
}

export default useNotificationCount
