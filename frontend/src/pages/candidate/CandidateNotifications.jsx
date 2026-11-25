
import { useEffect, useState } from 'react'

import {
  Bell,
  BellRing,
  Mail,
  CheckCheck,
  Check,
  RefreshCw,
  Trash2,
  BriefcaseBusiness,
  Award,
  FileCheck,
  XCircle,
  PartyPopper,
  AlertCircle,
  Inbox,
  X,
} from 'lucide-react'

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from '@/services/notificationService'

// ==========================================
// Notification Configuration
// ==========================================

const INITIAL_SUMMARY = {
  total: 0,
  unread: 0,
  read: 0,
}

const FILTERS = [
  { value: 'ALL', label: 'All' },
  { value: 'UNREAD', label: 'Unread' },
  { value: 'READ', label: 'Read' },
]

const SUMMARY_CARDS = [
  {
    key: 'total',
    label: 'Total Notifications',
    filter: 'ALL',
    icon: Bell,
    style: 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
  },
  {
    key: 'unread',
    label: 'Unread Notifications',
    filter: 'UNREAD',
    icon: Mail,
    style: 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400',
  },
  {
    key: 'read',
    label: 'Read Notifications',
    filter: 'READ',
    icon: CheckCheck,
    style: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
  },
]

// ==========================================
// Notification Appearance
// ==========================================

function getNotificationAppearance(notification) {
  const title = notification.title.toLowerCase()

  if (title.includes('resume analysis')) {
    return {
      icon: FileCheck,
      style: 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
    }
  }

  if (title.includes('recommendation')) {
    return {
      icon: BriefcaseBusiness,
      style: 'bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400',
    }
  }

  switch (notification.notification_type) {
    case 'SHORTLISTED':
      return {
        icon: Award,
        style: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
      }

    case 'HIRED':
      return {
        icon: PartyPopper,
        style: 'bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400',
      }

    case 'REJECTED':
      return {
        icon: XCircle,
        style: 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400',
      }

    case 'APPLICATION':
      return {
        icon: BriefcaseBusiness,
        style: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400',
      }

    default:
      return {
        icon: Bell,
        style: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
      }
  }
}

// ==========================================
// Format Notification Date
// ==========================================

function formatNotificationDate(value) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date'
  }

  const difference = Math.max(
    0,
    Date.now() - date.getTime()
  )

  const minutes = Math.floor(difference / 60000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (minutes < 1) return 'Just now'

  if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? '' : 's'} ago`
  }

  if (hours < 24) {
    return `${hours} hour${hours === 1 ? '' : 's'} ago`
  }

  if (days === 1) return 'Yesterday'

  if (days < 7) {
    return `${days} days ago`
  }

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// ==========================================
// Error Message Helper
// ==========================================

function getErrorMessage(error, fallback) {
  const message =
    error?.response?.data?.message ||
    error?.response?.data?.detail

  return typeof message === 'string'
    ? message
    : fallback
}

// ==========================================
// Notification Card
// ==========================================

function NotificationCard({
  notification,
  disabled,
  onMarkRead,
  onDelete,
}) {
  const appearance =
    getNotificationAppearance(notification)

  const Icon = appearance.icon

  return (
    <article
      className={`rounded-2xl border p-4 transition-all sm:p-5 ${
        notification.is_read
          ? 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
          : 'border-blue-200 bg-blue-50/60 dark:border-blue-900 dark:bg-blue-950/20'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${appearance.style}`}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {notification.title}
            </h3>

            {!notification.is_read && (
              <span className="h-2 w-2 rounded-full bg-blue-600" />
            )}
          </div>

          <p className="mt-2 break-words text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {notification.message}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {formatNotificationDate(
                notification.created_at
              )}
            </span>

            <span>•</span>

            <span>
              {notification.notification_type_display}
            </span>

            <span>•</span>

            <span>
              {notification.is_read ? 'Read' : 'Unread'}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            {!notification.is_read && (
              <button
                type="button"
                disabled={disabled}
                onClick={() =>
                  onMarkRead(notification.id)
                }
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 disabled:opacity-50 dark:text-blue-400"
              >
                <Check size={16} />
                Mark as read
              </button>
            )}

            <button
              type="button"
              disabled={disabled}
              onClick={() => onDelete(notification)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-red-600 disabled:opacity-50 dark:text-slate-400"
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

// ==========================================
// Loading Skeleton
// ==========================================

function NotificationSkeleton() {
  return (
    <div className="space-y-4" role="status">
      <span className="sr-only">
        Loading notifications
      </span>

      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="flex animate-pulse gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="h-12 w-12 shrink-0 rounded-xl bg-slate-200 dark:bg-slate-800" />

          <div className="flex-1 space-y-3">
            <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  )
}

// ==========================================
// Main Candidate Notifications Page
// ==========================================

function CandidateNotifications() {
  const [notifications, setNotifications] = useState([])
  const [summary, setSummary] = useState(INITIAL_SUMMARY)
  const [filter, setFilter] = useState('ALL')

  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [refreshKey, setRefreshKey] = useState(0)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // ========================================
  // Load Notifications
  // ========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadNotifications() {
      try {
        const data = await getNotifications({
          status: filter,
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setNotifications(data.notifications)
        setSummary(data.summary)
        setError('')
      } catch (err) {
        if (controller.signal.aborted) return

        setError(
          getErrorMessage(
            err,
            'Unable to load notifications. Please try again.'
          )
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadNotifications()

    return () => controller.abort()
  }, [filter, refreshKey])

  // ========================================
  // Refresh Notifications
  // ========================================

  function refreshNotifications() {
    setLoading(true)
    setError('')
    setRefreshKey((previous) => previous + 1)
  }

  // ========================================
  // Change Notification Filter
  // ========================================

  function handleFilterChange(value) {
    if (value === filter || actionLoading) return

    setLoading(true)
    setError('')
    setSuccess('')
    setFilter(value)
  }

  // ========================================
  // Mark Single Notification as Read
  // ========================================

  async function handleMarkRead(notificationId) {
    if (actionLoading) return

    setActionLoading(true)
    setError('')
    setSuccess('')

    try {
      await markNotificationAsRead(notificationId)

      setSuccess('Notification marked as read.')

      window.dispatchEvent(
        new Event('hiresmart:notifications-updated')
      )

      refreshNotifications()
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          'Unable to mark notification as read.'
        )
      )
    } finally {
      setActionLoading(false)
    }
  }

  // ========================================
  // Mark All Notifications as Read
  // ========================================

  async function handleMarkAllRead() {
    if (actionLoading || summary.unread === 0) return

    setActionLoading(true)
    setError('')
    setSuccess('')

    try {
      await markAllNotificationsAsRead()

      setSuccess(
        'All notifications marked as read.'
      )

      window.dispatchEvent(
        new Event('hiresmart:notifications-updated')
      )

      refreshNotifications()
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          'Unable to mark all notifications as read.'
        )
      )
    } finally {
      setActionLoading(false)
    }
  }

  // ========================================
  // Delete Notification
  // ========================================

  async function handleDeleteNotification() {
    if (!deleteTarget || actionLoading) return

    setActionLoading(true)
    setError('')
    setSuccess('')

    try {
      await deleteNotification(deleteTarget.id)

      setDeleteTarget(null)
      setSuccess('Notification deleted successfully.')

      window.dispatchEvent(
        new Event('hiresmart:notifications-updated')
      )

      refreshNotifications()
    } catch (err) {
      setDeleteTarget(null)

      setError(
        getErrorMessage(
          err,
          'Unable to delete notification.'
        )
      )
    } finally {
      setActionLoading(false)
    }
  }

  const busy = loading || actionLoading

  // ========================================
  // Dashboard UI
  // ========================================

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <BellRing size={25} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Notifications
            </h1>
          </div>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Stay updated with your applications,
            resume analysis and career opportunities.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={refreshNotifications}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          <RefreshCw
            size={17}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {SUMMARY_CARDS.map((card) => {
          const Icon = card.icon

          return (
            <button
              key={card.key}
              type="button"
              disabled={actionLoading}
              aria-pressed={filter === card.filter}
              onClick={() =>
                handleFilterChange(card.filter)
              }
              className={`rounded-2xl border bg-white p-5 text-left transition-all hover:shadow-md dark:bg-slate-900 ${
                filter === card.filter
                  ? 'border-blue-500 ring-1 ring-blue-500'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${card.style}`}>
                  <Icon size={22} />
                </div>

                <span className="text-3xl font-bold text-slate-900 dark:text-white">
                  {summary[card.key]}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </p>
            </button>
          )
        })}
      </div>

      {/* Success Message */}

      {success && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
        >
          <CheckCheck size={20} />

          <span className="flex-1">
            {success}
          </span>

          <button
            type="button"
            aria-label="Dismiss success message"
            onClick={() => setSuccess('')}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
        >
          <AlertCircle size={20} />

          <span className="flex-1">
            {error}
          </span>

          <button
            type="button"
            disabled={busy}
            onClick={refreshNotifications}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Notification Filters */}

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {FILTERS.map((item) => {
              const count =
                item.value === 'ALL'
                  ? summary.total
                  : item.value === 'UNREAD'
                    ? summary.unread
                    : summary.read

              return (
                <button
                  key={item.value}
                  type="button"
                  disabled={actionLoading}
                  aria-pressed={filter === item.value}
                  onClick={() =>
                    handleFilterChange(item.value)
                  }
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    filter === item.value
                      ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-blue-400'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item.label} ({count})
                </button>
              )
            })}
          </div>

          <button
            type="button"
            disabled={busy || summary.unread === 0}
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-400"
          >
            <CheckCheck size={18} />
            Mark all as read
          </button>
        </div>

        {/* Notification Content */}

        {loading ? (
          <NotificationSkeleton />
        ) : notifications.length === 0 && !error ? (
          <div className="flex flex-col items-center px-4 py-16 text-center">
            <div className="rounded-full bg-slate-100 p-6 text-slate-400 dark:bg-slate-800">
              <Inbox size={42} />
            </div>

            <h2 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
              {filter === 'UNREAD'
                ? "You're all caught up!"
                : filter === 'READ'
                  ? 'No read notifications'
                  : 'No notifications yet'}
            </h2>

            <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              {filter === 'ALL'
                ? 'Updates about your applications, resume analysis and job recommendations will appear here.'
                : 'There are no notifications matching this filter.'}
            </p>

            {filter !== 'ALL' && (
              <button
                type="button"
                onClick={() =>
                  handleFilterChange('ALL')
                }
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                View all notifications
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing {notifications.length}{' '}
              notification{notifications.length === 1 ? '' : 's'}
            </p>

            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                disabled={busy}
                onMarkRead={handleMarkRead}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-notification-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900"
          >
            <div className="inline-flex rounded-xl bg-red-100 p-3 text-red-600 dark:bg-red-950">
              <Trash2 size={24} />
            </div>

            <h2
              id="delete-notification-title"
              className="mt-4 text-xl font-bold text-slate-900 dark:text-white"
            >
              Delete notification?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Are you sure you want to delete
              &quot;{deleteTarget.title}&quot;?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={actionLoading}
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={handleDeleteNotification}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {actionLoading
                  ? 'Deleting...'
                  : 'Delete notification'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CandidateNotifications
