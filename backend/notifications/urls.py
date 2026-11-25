
from django.urls import path

from notifications.views import (
    NotificationListView,
    NotificationUnreadCountView,
    NotificationMarkAsReadView,
    NotificationMarkAllAsReadView,
    NotificationDeleteView,
)


# ==========================================
# Step 250.13 - Notification URLs
# ==========================================

app_name = "notifications"


urlpatterns = [

    # Retrieve all notifications

    path(
        "",
        NotificationListView.as_view(),
        name="notification-list"
    ),

    # Retrieve unread notification count

    path(
        "unread-count/",
        NotificationUnreadCountView.as_view(),
        name="notification-unread-count"
    ),

    # Mark all notifications as read

    path(
        "read-all/",
        NotificationMarkAllAsReadView.as_view(),
        name="notification-mark-all-read"
    ),

    # Mark individual notification as read

    path(
        "<int:notification_id>/read/",
        NotificationMarkAsReadView.as_view(),
        name="notification-mark-read"
    ),

    # Delete individual notification

    path(
        "<int:notification_id>/",
        NotificationDeleteView.as_view(),
        name="notification-delete"
    ),

]
