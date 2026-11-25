
from django.db.models import Count, Q
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from notifications.models import Notification
from notifications.serializers import NotificationSerializer


# ==========================================
# Step 250.7 - Notification List API
# ==========================================

class NotificationListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Validate status filter

        notification_status = request.query_params.get(
            "status",
            "ALL"
        ).strip().upper()

        valid_statuses = [
            "ALL",
            "READ",
            "UNREAD",
        ]

        if notification_status not in valid_statuses:

            return Response(
                {
                    "message": "Invalid notification status.",
                    "allowed_statuses": valid_statuses,
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Retrieve current user notifications

        notifications = Notification.objects.filter(
            user=request.user
        )

        # Calculate notification summary

        summary = notifications.aggregate(

            total=Count("id"),

            read=Count(
                "id",
                filter=Q(is_read=True)
            ),

            unread=Count(
                "id",
                filter=Q(is_read=False)
            ),

        )

        # Apply status filter

        if notification_status == "READ":

            notifications = notifications.filter(
                is_read=True
            )

        elif notification_status == "UNREAD":

            notifications = notifications.filter(
                is_read=False
            )

        # Latest notifications first

        notifications = notifications.order_by(
            "-created_at",
            "-id"
        )

        # Serialize notifications

        serializer = NotificationSerializer(
            notifications,
            many=True
        )

        notification_data = serializer.data

        # Return response

        response = Response(
            {
                "message": "Notifications retrieved successfully.",
                "count": len(notification_data),
                "summary": summary,
                "notifications": notification_data,
            },
            status=status.HTTP_200_OK
        )

        response["Cache-Control"] = "private, no-store"

        return response


# ==========================================
# Step 250.8 - Unread Notification Count API
# ==========================================

class NotificationUnreadCountView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Count current user unread notifications

        unread_count = Notification.objects.filter(
            user=request.user,
            is_read=False
        ).count()

        # Return response

        response = Response(
            {
                "message": "Unread notification count retrieved successfully.",
                "unread_count": unread_count,
            },
            status=status.HTTP_200_OK
        )

        response["Cache-Control"] = "private, no-store"

        return response


# ==========================================
# Step 250.9 - Mark Notification as Read API
# ==========================================

class NotificationMarkAsReadView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, notification_id):

        # Retrieve current user notification

        notification = get_object_or_404(
            Notification,
            id=notification_id,
            user=request.user
        )

        # Mark notification as read

        if not notification.is_read:

            notification.is_read = True

            notification.save(
                update_fields=["is_read"]
            )

        # Retrieve updated unread count

        unread_count = Notification.objects.filter(
            user=request.user,
            is_read=False
        ).count()

        # Serialize updated notification

        serializer = NotificationSerializer(
            notification
        )

        # Return response

        response = Response(
            {
                "message": "Notification marked as read successfully.",
                "unread_count": unread_count,
                "notification": serializer.data,
            },
            status=status.HTTP_200_OK
        )

        response["Cache-Control"] = "private, no-store"

        return response


# ==========================================
# Step 250.10 - Mark All Notifications as Read
# ==========================================

class NotificationMarkAllAsReadView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request):

        # Bulk update current user unread notifications

        updated_count = Notification.objects.filter(
            user=request.user,
            is_read=False
        ).update(
            is_read=True
        )

        # Retrieve remaining unread count

        unread_count = Notification.objects.filter(
            user=request.user,
            is_read=False
        ).count()

        # Return response

        response = Response(
            {
                "message": "All notifications marked as read successfully.",
                "updated_count": updated_count,
                "unread_count": unread_count,
            },
            status=status.HTTP_200_OK
        )

        response["Cache-Control"] = "private, no-store"

        return response


# ==========================================
# Step 250.11 - Delete Notification API
# ==========================================

class NotificationDeleteView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, notification_id):

        # Retrieve current user notification

        notification = get_object_or_404(
            Notification,
            id=notification_id,
            user=request.user
        )

        # Delete notification

        notification.delete()

        # Retrieve updated notification summary

        summary = Notification.objects.filter(
            user=request.user
        ).aggregate(

            total=Count("id"),

            read=Count(
                "id",
                filter=Q(is_read=True)
            ),

            unread=Count(
                "id",
                filter=Q(is_read=False)
            ),

        )

        # Return response

        response = Response(
            {
                "message": "Notification deleted successfully.",
                "deleted_id": notification_id,
                "unread_count": summary["unread"],
                "summary": summary,
            },
            status=status.HTTP_200_OK
        )

        response["Cache-Control"] = "private, no-store"

        return response
