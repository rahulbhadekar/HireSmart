from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers

from candidates.models import CandidateProfile
from recruiters.models import RecruiterProfile


User = get_user_model()


class CandidateRegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    class Meta:
        model = User

        fields = (
            "id",
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
        )

        read_only_fields = ("id",)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "A user with this email already exists."
            )

        return value

    @transaction.atomic
    def create(self, validated_data):

        password = validated_data.pop("password")

        user = User(
            **validated_data,
            role="CANDIDATE"
        )

        user.set_password(password)
        user.save()

        CandidateProfile.objects.create(
            user=user
        )

        return user






class RecruiterRegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    class Meta:
        model = User

        fields = (
            "id",
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
        )

        read_only_fields = ("id",)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "A user with this email already exists."
            )

        return value

    @transaction.atomic
    def create(self, validated_data):

        password = validated_data.pop("password")

        user = User(
            **validated_data,
            role="RECRUITER"
        )

        user.set_password(password)
        user.save()

        RecruiterProfile.objects.create(
            user=user,
            is_verified=False
        )

        return user




# Current Logged-in User Serializer
class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
        )

        read_only_fields = fields
