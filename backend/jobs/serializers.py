
from rest_framework import serializers

from .models import Job, JobSkill


class JobSkillSerializer(serializers.ModelSerializer):

    skill_name = serializers.CharField(
        source="skill.name",
        read_only=True
    )

    class Meta:
        model = JobSkill

        fields = [
            "id",
            "skill",
            "skill_name",
            "is_required",
        ]

        read_only_fields = [
            "id",
            "skill_name",
        ]


class JobSerializer(serializers.ModelSerializer):

    company_name = serializers.CharField(
        source="company.name",
        read_only=True
    )

    recruiter_email = serializers.EmailField(
        source="recruiter.email",
        read_only=True
    )

    job_skills = JobSkillSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Job

        fields = [
            "id",
            "title",
            "description",
            "company",
            "company_name",
            "recruiter",
            "recruiter_email",
            "location",
            "job_type",
            "work_mode",
            "min_salary",
            "max_salary",
            "min_experience",
            "max_experience",
            "status",
            "job_skills",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "company",
            "company_name",
            "recruiter",
            "recruiter_email",
            "job_skills",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):

        attrs = super().validate(attrs)

        min_salary = attrs.get(
            "min_salary",
            getattr(self.instance, "min_salary", None)
        )

        max_salary = attrs.get(
            "max_salary",
            getattr(self.instance, "max_salary", None)
        )

        if (
            min_salary is not None
            and max_salary is not None
            and min_salary > max_salary
        ):
            raise serializers.ValidationError({
                "max_salary": "Maximum salary must be greater than or equal to minimum salary."
            })

        min_experience = attrs.get(
            "min_experience",
            getattr(self.instance, "min_experience", 0)
        )

        max_experience = attrs.get(
            "max_experience",
            getattr(self.instance, "max_experience", None)
        )

        if (
            max_experience is not None
            and min_experience > max_experience
        ):
            raise serializers.ValidationError({
                "max_experience": "Maximum experience must be greater than or equal to minimum experience."
            })

        return attrs




class JobSkillCreateSerializer(serializers.ModelSerializer):

    skill_name = serializers.CharField(
        source="skill.name",
        read_only=True
    )

    class Meta:
        model = JobSkill

        fields = [
            "id",
            "job",
            "skill",
            "skill_name",
            "is_required",
        ]

        read_only_fields = [
            "id",
            "job",
            "skill_name",
        ]

    def validate_skill(self, value):

        job = self.context.get("job")

        if job and JobSkill.objects.filter(
            job=job,
            skill=value
        ).exists():

            raise serializers.ValidationError(
                "This skill is already added to this job."
            )

        return value
