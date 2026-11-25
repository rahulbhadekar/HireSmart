
import api from '@/services/api'

// ==========================================
// Notification Status Configuration
// ==========================================

const VALID_STATUSES = ['ALL', 'READ', 'UNREAD']

// ==========================================
// Validate Notification ID
// ==========================================

function validateNotificationId(notificationId) {
  const id = Number(notificationId)

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Invalid notification ID.')
  }

  return id
}

// ==========================================
// Validate Notification Summary
// ==========================================

function validateSummary(summary) {
  if (
    !summary ||
    !Number.isInteger(summary.total) ||
    !Number.isInteger(summary.read) ||
    !Number.isInteger(summary.unread) ||
    summary.total < 0 ||
    summary.read < 0 ||
    summary.unread < 0 ||
    summary.total !== summary.read + summary.unread
  ) {
    throw new Error('Invalid notification summary.')
  }

  return summary
}

// ==========================================
// Validate Unread Count
// ==========================================

function validateUnreadCount(count) {
  if (!Number.isInteger(count) || count < 0) {
    throw new Error('Invalid unread notification count.')
  }

  return count
}

// ==========================================
// Get Notifications
// ==========================================

export async function getNotifications({
  status = 'ALL',
  signal,
} = {}) {
  const normalizedStatus = String(status)
    .trim()
    .toUpperCase()

  if (!VALID_STATUSES.includes(normalizedStatus)) {
    throw new Error('Invalid notification status.')
  }

  const response = await api.get('/notifications/', {
    params: {
      status: normalizedStatus,
    },
    signal,
  })

  const data = response.data

  if (!data || !Array.isArray(data.notifications)) {
    throw new Error('Invalid notification response.')
  }

  validateSummary(data.summary)

  if (data.count !== data.notifications.length) {
    throw new Error('Invalid notification count.')
  }

  return data
}

// ==========================================
// Get Unread Notification Count
// ==========================================

export async function getUnreadCount({
  signal,
} = {}) {
  const response = await api.get(
    '/notifications/unread-count/',
    {
      signal,
    }
  )

  const data = response.data

  validateUnreadCount(data?.unread_count)

  return data
}

// ==========================================
// Mark Single Notification as Read
// ==========================================

export async function markNotificationAsRead(
  notificationId,
  { signal } = {}
) {
  const id = validateNotificationId(notificationId)

  const response = await api.patch(
    `/notifications/${id}/read/`,
    {},
    {
      signal,
    }
  )

  const data = response.data

  if (
    !data?.notification ||
    Number(data.notification.id) !== id ||
    data.notification.is_read !== true
  ) {
    throw new Error('Invalid notification update response.')
  }

  validateUnreadCount(data.unread_count)

  return data
}

// ==========================================
// Mark All Notifications as Read
// ==========================================

export async function markAllNotificationsAsRead({
  signal,
} = {}) {
  const response = await api.patch(
    '/notifications/read-all/',
    {},
    {
      signal,
    }
  )

  const data = response.data

  validateUnreadCount(data?.unread_count)

  if (
    !Number.isInteger(data.updated_count) ||
    data.updated_count < 0
  ) {
    throw new Error('Invalid notification update count.')
  }

  return data
}

// ==========================================
// Delete Notification
// ==========================================

export async function deleteNotification(
  notificationId,
  { signal } = {}
) {
  const id = validateNotificationId(notificationId)

  const response = await api.delete(
    `/notifications/${id}/`,
    {
      signal,
    }
  )

  const data = response.data

  if (!data || Number(data.deleted_id) !== id) {
    throw new Error('Invalid notification deletion response.')
  }

  validateSummary(data.summary)
  validateUnreadCount(data.unread_count)

  return data
}
