from rest_framework import serializers

from .models import Job, JobSkill


# ==========================================
# Public Job Skill Serializer
# ==========================================

class PublicJobSkillSerializer(serializers.ModelSerializer):

    skill_name = serializers.CharField(
        source="skill.name",
        read_only=True
    )

    class Meta:
        model = JobSkill

        fields = [
            "id",
            "skill_name",
            "is_required",
        ]

        read_only_fields = fields


# ==========================================
# Public Job List Serializer
# ==========================================

class PublicJobListSerializer(serializers.ModelSerializer):

    company_name = serializers.CharField(
        source="company.name",
        read_only=True
    )

    company_industry = serializers.CharField(
        source="company.industry",
        read_only=True
    )

    company_logo = serializers.ImageField(
        source="company.logo",
        read_only=True,
        allow_null=True
    )

    job_type_display = serializers.CharField(
        source="get_job_type_display",
        read_only=True
    )

    work_mode_display = serializers.CharField(
        source="get_work_mode_display",
        read_only=True
    )

    description = serializers.SerializerMethodField()

    job_skills = PublicJobSkillSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Job

        fields = [
            "id",
            "title",
            "description",
            "company_name",
            "company_industry",
            "company_logo",
            "location",
            "job_type",
            "job_type_display",
            "work_mode",
            "work_mode_display",
            "min_salary",
            "max_salary",
            "min_experience",
            "max_experience",
            "status",
            "job_skills",
            "created_at",
        ]

        read_only_fields = fields

    def get_description(self, obj):

        description = " ".join(
            (obj.description or "").split()
        )

        max_length = 300

        if len(description) <= max_length:
            return description

        shortened = description[:max_length]

        if " " in shortened:
            shortened = shortened.rsplit(" ", 1)[0]

        return shortened.rstrip() + "..."


# ==========================================
# Public Job Company Serializer
# ==========================================

class PublicJobCompanySerializer(serializers.Serializer):

    name = serializers.CharField(
        read_only=True
    )

    industry = serializers.CharField(
        read_only=True
    )

    description = serializers.CharField(
        read_only=True
    )

    location = serializers.CharField(
        read_only=True
    )

    website = serializers.URLField(
        read_only=True
    )

    logo = serializers.ImageField(
        read_only=True,
        allow_null=True
    )


# ==========================================
# Public Job Details Serializer
# ==========================================

class PublicJobDetailSerializer(
    PublicJobListSerializer
):

    description = serializers.CharField(
        read_only=True
    )

    company_details = PublicJobCompanySerializer(
        source="company",
        read_only=True
    )

    required_skills = serializers.SerializerMethodField()

    optional_skills = serializers.SerializerMethodField()

    class Meta(PublicJobListSerializer.Meta):

        fields = [
            *PublicJobListSerializer.Meta.fields,
            "company_details",
            "required_skills",
            "optional_skills",
            "updated_at",
        ]

        read_only_fields = fields

    def get_required_skills(self, obj):

        return [
            item.skill.name
            for item in obj.job_skills.all()
            if item.is_required
        ]

    def get_optional_skills(self, obj):

        return [
            item.skill.name
            for item in obj.job_skills.all()
            if not item.is_required
        ]