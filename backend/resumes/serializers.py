from rest_framework import serializers
from .models import Resume
from .models import Resume, ResumeAnalysis


# ==========================================
# Resume Upload Serializer
# ==========================================

class ResumeSerializer(serializers.ModelSerializer):

    candidate_email = serializers.EmailField(
        source="candidate.user.email",
        read_only=True
    )

    file = serializers.FileField(
        required=True,
        write_only=True
    )

    class Meta:

        model = Resume

        fields = [
            "id",
            "candidate",
            "candidate_email",
            "file",
            "storage_path",
            "original_filename",
            "is_primary",
            "uploaded_at"
        ]

        read_only_fields = [
            "id",
            "candidate",
            "candidate_email",
            "storage_path",
            "original_filename",
            "is_primary",
            "uploaded_at"
        ]

    def validate_file(self, value):

        if not value.name.lower().endswith(".pdf"):
            raise serializers.ValidationError(
                "Only PDF files are allowed."
            )

        if value.size == 0:
            raise serializers.ValidationError(
                "Resume file cannot be empty."
            )

        max_size = 5 * 1024 * 1024

        if value.size > max_size:
            raise serializers.ValidationError(
                "Resume file size must not exceed 5 MB."
            )

        value.seek(0)

        file_header = value.read(5)

        value.seek(0)

        if file_header != b"%PDF-":
            raise serializers.ValidationError(
                "Invalid PDF file."
            )

        return value


# ==========================================
# Resume Listing Serializer
# ==========================================

class ResumeListSerializer(serializers.ModelSerializer):

    class Meta:

        model = Resume

        fields = [
            "id",
            "original_filename",
            "is_primary",
            "uploaded_at"
        ]

        read_only_fields = fields


# ==========================================
# Resume Detail Serializer
# ==========================================

class ResumeDetailSerializer(serializers.ModelSerializer):

    class Meta:

        model = Resume

        fields = [
            "id",
            "original_filename",
            "is_primary",
            "uploaded_at"
        ]

        read_only_fields = fields


class ResumeAnalysisSerializer(serializers.ModelSerializer):

    resume_id = serializers.IntegerField(read_only=True)
    job_id = serializers.IntegerField(read_only=True)

    class Meta:
        model = ResumeAnalysis

        fields = [
            "id",
            "resume_id",
            "job_id",
            "extracted_skills",
            "missing_skills",
            "match_score",
            "ai_feedback",
            "analyzed_at",
        ]

        read_only_fields = fields



class JobAnalysisRequestSerializer(serializers.Serializer):

    job_id = serializers.IntegerField(
        min_value=1
    )


class JobRecommendationRequestSerializer(
    serializers.Serializer
):

    min_score = serializers.FloatField(
        min_value=0,
        max_value=100,
        default=30
    )

    limit = serializers.IntegerField(
        min_value=1,
        max_value=50,
        default=10
    )


class ResumeAnalysisHistorySerializer(
    serializers.ModelSerializer
):

    resume_id = serializers.IntegerField(
        read_only=True
    )

    job_id = serializers.IntegerField(
        read_only=True
    )

    job_title = serializers.CharField(
        source="job.title",
        read_only=True,
        default=None
    )

    analysis_type = serializers.SerializerMethodField()

    extracted_skill_count = (
        serializers.SerializerMethodField()
    )

    missing_skill_count = (
        serializers.SerializerMethodField()
    )

    class Meta:

        model = ResumeAnalysis

        fields = [
            "id",
            "resume_id",
            "job_id",
            "job_title",
            "analysis_type",
            "match_score",
            "extracted_skill_count",
            "missing_skill_count",
            "analyzed_at",
        ]

        read_only_fields = fields

    def get_analysis_type(self, obj):

        if obj.job_id is not None:
            return "JOB_SPECIFIC"

        if obj.match_score is not None or obj.ai_feedback:
            return "HISTORICAL_JOB_ANALYSIS"

        return "GENERAL"

    def get_extracted_skill_count(self, obj):

        return len(obj.extracted_skills)

    def get_missing_skill_count(self, obj):

        return len(obj.missing_skills)


class ResumeAnalysisDetailSerializer(
    ResumeAnalysisHistorySerializer
):

    class Meta(
        ResumeAnalysisHistorySerializer.Meta
    ):

        fields = (
            ResumeAnalysisHistorySerializer.Meta.fields
            + [
                "extracted_skills",
                "missing_skills",
                "ai_feedback",
            ]
        )

        read_only_fields = fields