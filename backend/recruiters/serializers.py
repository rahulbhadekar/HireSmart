
from django.db import transaction
from rest_framework import serializers

from .models import RecruiterProfile


# ==========================================
# Recruiter Profile Serializer
# Step 254
# ==========================================

class RecruiterProfileSerializer(serializers.ModelSerializer):

    # ======================================
    # User Account Information
    # ======================================

    user_id = serializers.IntegerField(
        source="user.id",
        read_only=True
    )

    username = serializers.CharField(
        source="user.username",
        read_only=True
    )

    email = serializers.EmailField(
        source="user.email",
        read_only=True
    )

    first_name = serializers.CharField(
        source="user.first_name",
        max_length=150,
        required=False,
        allow_blank=False,
        trim_whitespace=True
    )

    last_name = serializers.CharField(
        source="user.last_name",
        max_length=150,
        required=False,
        allow_blank=True,
        trim_whitespace=True
    )

    full_name = serializers.SerializerMethodField()

    role = serializers.CharField(
        source="user.role",
        read_only=True
    )

    date_joined = serializers.DateTimeField(
        source="user.date_joined",
        read_only=True
    )


    # ======================================
    # Professional Information
    # ======================================

    designation = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=True,
        trim_whitespace=True
    )


    # ======================================
    # Company Information
    # ======================================

    company_details = serializers.SerializerMethodField()


    # ======================================
    # Serializer Configuration
    # ======================================

    class Meta:

        model = RecruiterProfile

        fields = [
            "id",
            "user_id",
            "username",
            "email",
            "first_name",
            "last_name",
            "full_name",
            "role",
            "designation",
            "company",
            "company_details",
            "is_verified",
            "date_joined",
        ]

        read_only_fields = [
            "id",
            "user_id",
            "username",
            "email",
            "full_name",
            "role",
            "company",
            "company_details",
            "is_verified",
            "date_joined",
        ]


    # ======================================
    # Full Name
    # ======================================

    def get_full_name(self, obj):

        return (
            obj.user.get_full_name()
            or obj.user.username
        )


    # ======================================
    # Company Details
    # ======================================

    def get_company_details(self, obj):

        company = obj.company

        if company is None:
            return None

        logo_url = None

        if company.logo:

            logo_url = company.logo.url

            request = self.context.get("request")

            if request is not None:

                logo_url = request.build_absolute_uri(
                    logo_url
                )

        return {
            "id": company.id,
            "name": company.name,
            "website": company.website,
            "industry": company.industry,
            "description": company.description,
            "location": company.location,
            "logo": logo_url,
        }


    # ======================================
    # Validate Protected Fields
    # ======================================

    def validate(self, attrs):

        protected_fields = {
            "id",
            "user_id",
            "username",
            "email",
            "full_name",
            "role",
            "company",
            "company_details",
            "is_verified",
            "date_joined",
            "user",
        }

        submitted_fields = set(
            self.initial_data.keys()
        )

        restricted_fields = (
            protected_fields & submitted_fields
        )

        if restricted_fields:

            raise serializers.ValidationError({
                field: "This field cannot be updated."
                for field in sorted(restricted_fields)
            })

        return attrs


    # ======================================
    # Update User and Recruiter Profile
    # ======================================

    @transaction.atomic
    def update(self, instance, validated_data):

        user_data = validated_data.pop(
            "user",
            {}
        )

        user = instance.user

        updated_user_fields = []

        for field in ("first_name", "last_name"):

            if field in user_data:

                setattr(
                    user,
                    field,
                    user_data[field]
                )

                updated_user_fields.append(field)

        if updated_user_fields:

            user.save(
                update_fields=updated_user_fields
            )

        instance = super().update(
            instance,
            validated_data
        )

        return instance
