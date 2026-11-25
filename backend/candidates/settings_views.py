
from django.contrib.auth import get_user_model
from django.db import IntegrityError, transaction
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import ValidationError

from accounts.permissions import IsCandidate

from .models import CandidateProfile, CandidateSettings

from .settings_serializers import (
    AccountSettingsSerializer,
    CandidateSettingsSerializer,
    ChangePasswordSerializer,
    NotificationPreferencesSerializer,
    AppearanceSettingsSerializer,
    PrivacySettingsSerializer,
    DeactivateAccountSerializer,
)

from accounts.security_service import revoke_user_refresh_tokens

User = get_user_model()


# ==========================================
# Common Candidate Settings Base View
# ==========================================

class CandidateSettingsBaseView(APIView):

    permission_classes = [
        IsAuthenticated,
        IsCandidate,
    ]

    def get_candidate(self, request):

        return get_object_or_404(
            CandidateProfile,
            user=request.user,
        )

    def get_settings(self, request):

        candidate = self.get_candidate(request)

        settings, _ = (
            CandidateSettings.objects.get_or_create(
                candidate=candidate,
            )
        )

        return settings

    def secure_response(
        self,
        data,
        status_code=status.HTTP_200_OK,
    ):

        response = Response(
            data,
            status=status_code,
        )

        response["Cache-Control"] = (
            "private, no-store"
        )

        return response


# ==========================================
# Candidate Settings Overview API
# ==========================================

class CandidateSettingsView(
    CandidateSettingsBaseView
):

    def get(self, request):

        settings = self.get_settings(request)

        account_serializer = (
            AccountSettingsSerializer(
                request.user
            )
        )

        settings_serializer = (
            CandidateSettingsSerializer(
                settings
            )
        )

        return self.secure_response({

            "message": (
                "Candidate settings retrieved "
                "successfully."
            ),

            "account": account_serializer.data,

            "settings": settings_serializer.data,
        })


# ==========================================
# Account Settings Update API
# Step 251.6
# ==========================================

class CandidateAccountSettingsView(
    CandidateSettingsBaseView
):

    def patch(self, request):

        self.get_candidate(request)

        try:

            with transaction.atomic():

                user = User.objects.select_for_update().get(
                    pk=request.user.pk
                )

                serializer = AccountSettingsSerializer(
                    user,
                    data=request.data,
                    partial=True,
                    context={"request": request},
                )

                serializer.is_valid(
                    raise_exception=True
                )

                serializer.save()

        except IntegrityError:

            raise ValidationError({
                "username": (
                    "Unable to save username. "
                    "It may already be taken."
                )
            })

        return self.secure_response({

            "message": (
                "Account settings updated successfully."
            ),

            "account": serializer.data,
        })


# ==========================================
# Change Password API
# Step 251.7
# ==========================================

class CandidateChangePasswordView(
    CandidateSettingsBaseView
):

    @transaction.atomic
    def post(self, request):

        self.get_candidate(request)

        user = User.objects.select_for_update().get(
            pk=request.user.pk
        )

        # Validate against the latest locked user record.
        request.user = user

        serializer = ChangePasswordSerializer(
            data=request.data,
            context={"request": request},
        )

        serializer.is_valid(
            raise_exception=True
        )

        user.set_password(
            serializer.validated_data["new_password"]
        )

        user.save(
            update_fields=["password"]
        )

        revoke_user_refresh_tokens(user)

        return self.secure_response({

            "message": (
                "Password changed successfully. "
                "Please log in again."
            ),

            "requires_login": True,
        })


# ==========================================
# Common Preferences Update View
# ==========================================

class CandidatePreferenceUpdateView(
    CandidateSettingsBaseView
):

    serializer_class = None

    success_message = (
        "Preferences updated successfully."
    )

    @transaction.atomic
    def patch(self, request):

        settings = self.get_settings(request)

        settings = (
            CandidateSettings.objects
            .select_for_update()
            .get(pk=settings.pk)
        )

        serializer = self.serializer_class(
            settings,
            data=request.data,
            partial=True,
            context={"request": request},
        )

        serializer.is_valid(
            raise_exception=True
        )

        serializer.save()

        return self.secure_response({

            "message": self.success_message,

            "settings": (
                CandidateSettingsSerializer(
                    settings
                ).data
            ),
        })


# ==========================================
# Notification Preferences API
# Step 251.8
# ==========================================

class CandidateNotificationSettingsView(
    CandidatePreferenceUpdateView
):

    serializer_class = (
        NotificationPreferencesSerializer
    )

    success_message = (
        "Notification preferences updated "
        "successfully."
    )


# ==========================================
# Appearance Settings API
# ==========================================

class CandidateAppearanceSettingsView(
    CandidatePreferenceUpdateView
):

    serializer_class = (
        AppearanceSettingsSerializer
    )

    success_message = (
        "Appearance preferences updated "
        "successfully."
    )


# ==========================================
# Privacy Settings API
# Step 251.9
# ==========================================

class CandidatePrivacySettingsView(
    CandidateSettingsBaseView
):

    def patch(self, request):

        self.get_candidate(request)

        # Do not expose an ineffective privacy control.
        # Enable after recruiter discoverability rules
        # have been implemented and tested.

        return self.secure_response(
            {
                "message": (
                    "Profile visibility management "
                    "is not available yet."
                ),

                "available": False,
            },
            status_code=(
                status.HTTP_501_NOT_IMPLEMENTED
            ),
        )


# ==========================================
# Account Deactivation API
# Step 251.10
# ==========================================

class CandidateDeactivateAccountView(
    CandidateSettingsBaseView
):

    @transaction.atomic
    def post(self, request):

        self.get_candidate(request)

        user = User.objects.select_for_update().get(
            pk=request.user.pk
        )

        request.user = user

        serializer = DeactivateAccountSerializer(
            data=request.data,
            context={"request": request},
        )

        serializer.is_valid(
            raise_exception=True
        )

        user.is_active = False

        user.save(
            update_fields=["is_active"]
        )

        revoke_user_refresh_tokens(user)

        return self.secure_response({

            "message": (
                "Your account has been deactivated "
                "successfully."
            ),

            "is_active": False,

            "requires_login": True,
        })
