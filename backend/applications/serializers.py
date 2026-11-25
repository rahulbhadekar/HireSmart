
from rest_framework import serializers

from .models import Application
from jobs.models import Job


# ==========================================
# Application Serializer
# ==========================================

class ApplicationSerializer(serializers.ModelSerializer):

    candidate_email = serializers.EmailField(
        source="candidate.user.email",
        read_only=True
    )

    job_title = serializers.CharField(
        source="job.title",
        read_only=True
    )

    company_name = serializers.CharField(
        source="job.company.name",
        read_only=True
    )

    class Meta:
        model = Application

        fields = [
            "id",
            "candidate",
            "candidate_email",
            "job",
            "job_title",
            "company_name",
            "status",
            "cover_letter",
            "applied_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "candidate",
            "candidate_email",
            "job_title",
            "company_name",
            "status",
            "applied_at",
            "updated_at",
        ]


# ==========================================
# Application Create Serializer
# ==========================================

class ApplicationCreateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Application

        fields = [
            "id",
            "job",
            "cover_letter",
        ]

        read_only_fields = ["id"]

    def validate_job(self, value):

        if value.status != Job.JobStatus.ACTIVE:
            raise serializers.ValidationError(
                "You can only apply for active jobs."
            )

        request = self.context.get("request")

        if request and request.user.is_authenticated:

            try:
                candidate = request.user.candidate_profile
            except AttributeError:
                return value

            if Application.objects.filter(
                candidate=candidate,
                job=value
            ).exists():

                raise serializers.ValidationError(
                    "You have already applied for this job."
                )

        return value


# ==========================================
# Application Status Update Serializer
# ==========================================

class ApplicationStatusUpdateSerializer(
    serializers.ModelSerializer
):

    class Meta:
        model = Application

        fields = [
            "id",
            "status",
        ]

        read_only_fields = [
            "id",
        ]

    def validate_status(self, value):

        allowed_statuses = [
            Application.ApplicationStatus.REVIEWING,
            Application.ApplicationStatus.SHORTLISTED,
            Application.ApplicationStatus.REJECTED,
            Application.ApplicationStatus.HIRED,
        ]

        if value not in allowed_statuses:
            raise serializers.ValidationError(
                "Invalid status update. Choose REVIEWING, "
                "SHORTLISTED, REJECTED, or HIRED."
            )

        return value


# ==========================================
# Candidate Application Serializer
# Step 249 - My Applications Dashboard
# ==========================================

class CandidateApplicationSerializer(
    serializers.ModelSerializer
):

    job_id = serializers.IntegerField(
        read_only=True
    )

    job_title = serializers.CharField(
        source="job.title",
        read_only=True
    )

    company_name = serializers.CharField(
        source="job.company.name",
        read_only=True
    )

    location = serializers.CharField(
        source="job.location",
        read_only=True
    )

    job_type = serializers.CharField(
        source="job.job_type",
        read_only=True
    )

    work_mode = serializers.CharField(
        source="job.work_mode",
        read_only=True
    )

    min_salary = serializers.IntegerField(
        source="job.min_salary",
        read_only=True,
        allow_null=True
    )

    max_salary = serializers.IntegerField(
        source="job.max_salary",
        read_only=True,
        allow_null=True
    )

    job_status = serializers.CharField(
        source="job.status",
        read_only=True
    )

    status_display = serializers.CharField(
        source="get_status_display",
        read_only=True
    )

    class Meta:
        model = Application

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
            "status",
            "status_display",
            "cover_letter",
            "applied_at",
            "updated_at",
        ]

        read_only_fields = fields
