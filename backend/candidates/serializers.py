
from django.db import transaction

from rest_framework import serializers

from .models import (
    CandidateProfile,
    CandidateSkill,
    CandidateEducation,
    CandidateExperience,
    SavedJob,
)




# ==========================================
# Candidate Profile Serializer
# ==========================================

class CandidateProfileSerializer(serializers.ModelSerializer):

    email = serializers.EmailField(
        source="user.email",
        read_only=True,
    )

    username = serializers.CharField(
        source="user.username",
        read_only=True,
    )

    first_name = serializers.CharField(
        source="user.first_name",
        max_length=150,
        required=False,
        allow_blank=False,
        trim_whitespace=True,
    )

    last_name = serializers.CharField(
        source="user.last_name",
        max_length=150,
        required=False,
        allow_blank=False,
        trim_whitespace=True,
    )

    class Meta:

        model = CandidateProfile

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "phone",
            "location",
            "headline",
            "education",
            "experience_years",
            "bio",
            "portfolio_url",
            "linkedin_url",
            "github_url",
        ]

        read_only_fields = ["id"]

    def validate_first_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "First name cannot be empty."
            )

        return value

    def validate_last_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Last name cannot be empty."
            )

        return value

    @transaction.atomic
    def update(self, instance, validated_data):

        user_data = validated_data.pop(
            "user",
            {},
        )

        user = instance.user

        for field in ("first_name", "last_name"):

            if field in user_data:
                setattr(
                    user,
                    field,
                    user_data[field],
                )

        if user_data:
            user.save(
                update_fields=list(user_data.keys())
            )

        return super().update(
            instance,
            validated_data,
        )


# ==========================================
# Candidate Skill Serializer
# Step 239 - Skills Management
# ==========================================

class CandidateSkillSerializer(serializers.ModelSerializer):

    skill_name = serializers.CharField(
        source="skill.name",
        read_only=True,
    )

    class Meta:

        model = CandidateSkill

        fields = [
            "id",
            "skill",
            "skill_name",
            "proficiency",
        ]

        read_only_fields = [
            "id",
            "skill_name",
        ]

    def validate_skill(self, value):

        request = self.context.get("request")

        if request is None:
            return value

        if self.instance is not None:

            if value != self.instance.skill:

                raise serializers.ValidationError(
                    "You cannot change an existing skill. "
                    "Delete it and add a new skill instead."
                )

            return value

        if CandidateSkill.objects.filter(
            candidate__user=request.user,
            skill=value,
        ).exists():

            raise serializers.ValidationError(
                "This skill is already added to your profile."
            )

        return value


# ==========================================
# Candidate Education Serializer
# Step 240 - Education Management
# ==========================================

class CandidateEducationSerializer(serializers.ModelSerializer):

    class Meta:

        model = CandidateEducation

        fields = [
            "id",
            "institution",
            "degree",
            "field_of_study",
            "start_year",
            "end_year",
            "grade",
            "description",
        ]

        read_only_fields = ["id"]

    def validate_institution(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Institution name cannot be empty."
            )

        return value

    def validate_degree(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Degree cannot be empty."
            )

        return value

    def validate_start_year(self, value):

        if value < 1900 or value > 2100:
            raise serializers.ValidationError(
                "Start year must be between 1900 and 2100."
            )

        return value

    def validate_end_year(self, value):

        if value is not None and (
            value < 1900 or value > 2100
        ):
            raise serializers.ValidationError(
                "End year must be between 1900 and 2100."
            )

        return value

    def validate(self, attrs):

        start_year = attrs.get(
            "start_year",
            getattr(self.instance, "start_year", None),
        )

        end_year = attrs.get(
            "end_year",
            getattr(self.instance, "end_year", None),
        )

        if (
            start_year is not None
            and end_year is not None
            and end_year < start_year
        ):
            raise serializers.ValidationError({
                "end_year": (
                    "End year cannot be earlier "
                    "than start year."
                )
            })

        return attrs



# ==========================================
# Candidate Experience Serializer
# Step 241 - Experience Management
# ==========================================

class CandidateExperienceSerializer(serializers.ModelSerializer):

    class Meta:

        model = CandidateExperience

        fields = [
            "id",
            "company_name",
            "job_title",
            "employment_type",
            "location",
            "start_date",
            "end_date",
            "is_current",
            "description",
        ]

        read_only_fields = ["id"]

    def validate_company_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Company name cannot be empty."
            )

        return value

    def validate_job_title(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Job title cannot be empty."
            )

        return value

    def validate(self, attrs):

        start_date = attrs.get(
            "start_date",
            getattr(self.instance, "start_date", None),
        )

        end_date = attrs.get(
            "end_date",
            getattr(self.instance, "end_date", None),
        )

        is_current = attrs.get(
            "is_current",
            getattr(self.instance, "is_current", False),
        )

        if (
            start_date is not None
            and end_date is not None
            and end_date < start_date
        ):
            raise serializers.ValidationError({
                "end_date": (
                    "End date cannot be earlier "
                    "than start date."
                )
            })

        if is_current and end_date is not None:
            raise serializers.ValidationError({
                "end_date": (
                    "End date must be empty "
                    "for a current job."
                )
            })

        return attrs



# ==========================================
# Candidate Saved Jobs Serializer
# Step 248 - Saved Jobs Management
# ==========================================

class SavedJobSerializer(serializers.ModelSerializer):

    job_id = serializers.IntegerField(
        source="job.id",
        read_only=True,
    )

    job_title = serializers.CharField(
        source="job.title",
        read_only=True,
    )

    company_name = serializers.CharField(
        source="job.company.name",
        read_only=True,
    )

    location = serializers.CharField(
        source="job.location",
        read_only=True,
    )

    job_type = serializers.CharField(
        source="job.job_type",
        read_only=True,
    )

    work_mode = serializers.CharField(
        source="job.work_mode",
        read_only=True,
    )

    min_salary = serializers.IntegerField(
        source="job.min_salary",
        read_only=True,
        allow_null=True,
    )

    max_salary = serializers.IntegerField(
        source="job.max_salary",
        read_only=True,
        allow_null=True,
    )

    job_status = serializers.CharField(
        source="job.status",
        read_only=True,
    )

    class Meta:

        model = SavedJob

        fields = [
            "id",
            "job_id",
            "job_title",
            "company_name",
            "location",
            "job_type",
            "work_mode",
            "min_salary",
            "max_salary",
            "job_status",
            "saved_at",
        ]

        read_only_fields = fields
