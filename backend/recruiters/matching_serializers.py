
from rest_framework import serializers

from jobs.models import Job


# ==========================================
# Matching Job List Serializer
# ==========================================

class MatchingJobSerializer(serializers.ModelSerializer):

    company_name = serializers.CharField(
        source="company.name",
        read_only=True,
    )

    total_applicants = serializers.IntegerField(
        read_only=True,
    )

    class Meta:

        model = Job

        fields = [
            "id",
            "title",
            "company_name",
            "location",
            "job_type",
            "work_mode",
            "status",
            "min_experience",
            "max_experience",
            "total_applicants",
            "created_at",
            "updated_at",
        ]

        read_only_fields = fields


# ==========================================
# Matching Privacy Serializer
# ==========================================


class MatchingPrivacySerializer(serializers.Serializer):

    profile_access_allowed = serializers.BooleanField()

    profile_access_status = serializers.SerializerMethodField()

    resume_access_allowed = serializers.BooleanField()

    def get_profile_access_status(self, obj):

        if obj.get("profile_access_allowed") is True:

            return "PROFILE_AVAILABLE"

        return "ACCESS_RESTRICTED"


# ==========================================
# Individual Candidate Matching Result
# ==========================================

class CandidateMatchingResultSerializer(
    serializers.Serializer
):

    candidate_id = serializers.IntegerField()

    application_id = serializers.IntegerField()

    application_status = serializers.CharField()

    applied_at = serializers.DateTimeField(
        allow_null=True,
    )

    rank = serializers.IntegerField(
        allow_null=True,
    )

    privacy = MatchingPrivacySerializer()

    overall_score = serializers.FloatField(
        allow_null=True,
    )

    available_evidence_score = serializers.FloatField(
        allow_null=True,
    )

    evidence_coverage = serializers.FloatField(
        allow_null=True,
    )

    evaluation_status = serializers.CharField()

    matching = serializers.DictField(
        allow_null=True,
    )

    message = serializers.CharField(
        required=False,
    )

    manual_review_required = serializers.BooleanField()


# ==========================================
# Candidate Evaluation Groups
# ==========================================

class CandidateMatchingGroupsSerializer(
    serializers.Serializer
):

    complete = CandidateMatchingResultSerializer(
        many=True,
    )

    partial = CandidateMatchingResultSerializer(
        many=True,
    )

    insufficient = CandidateMatchingResultSerializer(
        many=True,
    )

    not_applicable = CandidateMatchingResultSerializer(
        many=True,
    )

    restricted = CandidateMatchingResultSerializer(
        many=True,
    )


# ==========================================
# Matching Statistics Serializer
# ==========================================

class MatchingStatisticsSerializer(
    serializers.Serializer
):

    total_applicants = serializers.IntegerField()

    complete_evaluations = serializers.IntegerField()

    partial_evaluations = serializers.IntegerField()

    insufficient_data = serializers.IntegerField()

    not_applicable = serializers.IntegerField()

    restricted_profiles = serializers.IntegerField()

    ranked_candidates = serializers.IntegerField()

    unranked_candidates = serializers.IntegerField()

    average_complete_score = serializers.FloatField(
        allow_null=True,
    )

    highest_complete_score = serializers.FloatField(
        allow_null=True,
    )


# ==========================================
# Complete Job Matching Report
# ==========================================

class JobMatchingReportSerializer(
    serializers.Serializer
):

    ranking_version = serializers.CharField()

    job_id = serializers.IntegerField()

    job_title = serializers.CharField()

    job_requirements = serializers.DictField()

    statistics = MatchingStatisticsSerializer()

    candidate_groups = CandidateMatchingGroupsSerializer()

    manual_review_required = serializers.BooleanField()

    disclaimer = serializers.CharField()
