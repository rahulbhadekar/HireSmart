
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError

from rest_framework import serializers

from .models import CandidateSettings


User = get_user_model()


# ==========================================
# Account Settings Serializer
# Step 251.6 - Account Settings
# ==========================================

class AccountSettingsSerializer(serializers.ModelSerializer):

    first_name = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=False,
        trim_whitespace=True,
    )

    last_name = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=False,
        trim_whitespace=True,
    )

    class Meta:

        model = User

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "is_active",
            "date_joined",
        ]

        read_only_fields = [
            "id",
            "email",
            "role",
            "is_active",
            "date_joined",
        ]

    def validate_username(self, value):

        queryset = User.objects.filter(
            username__iexact=value
        )

        if self.instance is not None:

            queryset = queryset.exclude(
                pk=self.instance.pk
            )

        if queryset.exists():

            raise serializers.ValidationError(
                "This username is already taken."
            )

        return value


# ==========================================
# Complete Candidate Settings Serializer
# Step 251.5 - Settings Overview
# ==========================================

class CandidateSettingsSerializer(
    serializers.ModelSerializer
):

    class Meta:

        model = CandidateSettings

        fields = [
            "id",
            "application_notifications",
            "resume_analysis_notifications",
            "job_recommendation_notifications",
            "theme",
            "profile_visibility",
            "created_at",
            "updated_at",
        ]

        read_only_fields = fields


# ==========================================
# Change Password Serializer
# Step 251.7 - Security Settings
# ==========================================

class ChangePasswordSerializer(serializers.Serializer):

    current_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        max_length=4096,
    )

    new_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        max_length=4096,
    )

    confirm_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        max_length=4096,
    )

    def validate(self, attrs):

        user = self.context["request"].user

        current_password = attrs["current_password"]
        new_password = attrs["new_password"]
        confirm_password = attrs["confirm_password"]

        if not user.check_password(current_password):

            raise serializers.ValidationError({
                "current_password": (
                    "Current password is incorrect."
                )
            })

        if new_password != confirm_password:

            raise serializers.ValidationError({
                "confirm_password": (
                    "Passwords do not match."
                )
            })

        if user.check_password(new_password):

            raise serializers.ValidationError({
                "new_password": (
                    "New password must be different "
                    "from your current password."
                )
            })

        try:

            validate_password(
                new_password,
                user=user,
            )

        except DjangoValidationError as error:

            raise serializers.ValidationError({
                "new_password": error.messages
            })

        return attrs


# ==========================================
# Notification Preferences Serializer
# Step 251.8 - Notification Settings
# ==========================================

class NotificationPreferencesSerializer(
    serializers.ModelSerializer
):

    class Meta:

        model = CandidateSettings

        fields = [
            "application_notifications",
            "resume_analysis_notifications",
            "job_recommendation_notifications",
        ]


# ==========================================
# Appearance Settings Serializer
# Step 251 - Appearance Preferences
# ==========================================

class AppearanceSettingsSerializer(
    serializers.ModelSerializer
):

    class Meta:

        model = CandidateSettings

        fields = [
            "theme",
        ]


# ==========================================
# Privacy Settings Serializer
# Step 251.9 - Privacy Preferences
# ==========================================

class PrivacySettingsSerializer(
    serializers.ModelSerializer
):

    class Meta:

        model = CandidateSettings

        fields = [
            "profile_visibility",
        ]


# ==========================================
# Deactivate Account Serializer
# Step 251.10 - Account Management
# ==========================================

class DeactivateAccountSerializer(serializers.Serializer):

    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        max_length=4096,
    )

    confirm_deactivation = serializers.BooleanField(
        required=True,
    )

    def validate(self, attrs):

        user = self.context["request"].user

        if not attrs["confirm_deactivation"]:

            raise serializers.ValidationError({
                "confirm_deactivation": (
                    "You must confirm account deactivation."
                )
            })

        if not user.check_password(attrs["password"]):

            raise serializers.ValidationError({
                "password": (
                    "Incorrect password."
                )
            })

        return attrs
