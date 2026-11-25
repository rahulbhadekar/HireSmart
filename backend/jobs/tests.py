from django.test import TestCase

# Create your tests here.
from django.contrib.auth import get_user_model

from rest_framework.test import APITestCase

from companies.models import Company
from skills.models import Skill

from .models import Job, JobSkill


User = get_user_model()


class PublicJobAPITests(APITestCase):

    @classmethod
    def setUpTestData(cls):

        cls.recruiter = User.objects.create_user(
            username="public_test_recruiter",
            email="public-recruiter@example.com",
            password="TestPassword123!",
            role="RECRUITER"
        )

        cls.company = Company.objects.create(
            name="Test Technologies",
            industry="Software Development",
            location="Pune"
        )

        cls.active_job = Job.objects.create(
            recruiter=cls.recruiter,
            company=cls.company,
            title="Java Backend Developer",
            description="Java Spring Boot REST API",
            location="Pune",
            job_type="FULL_TIME",
            work_mode="REMOTE",
            min_salary=400000,
            max_salary=800000,
            min_experience=1,
            max_experience=3,
            status="ACTIVE"
        )

        cls.draft_job = Job.objects.create(
            recruiter=cls.recruiter,
            company=cls.company,
            title="Private Draft Job",
            description="Draft job",
            location="Pune",
            job_type="FULL_TIME",
            work_mode="REMOTE",
            status="DRAFT"
        )

        cls.closed_job = Job.objects.create(
            recruiter=cls.recruiter,
            company=cls.company,
            title="Closed Developer Job",
            description="Closed job",
            location="Pune",
            job_type="FULL_TIME",
            work_mode="REMOTE",
            status="CLOSED"
        )

        cls.skill = Skill.objects.create(
            name="PostgreSQL"
        )

        JobSkill.objects.create(
            job=cls.active_job,
            skill=cls.skill,
            is_required=True
        )

    def test_public_jobs_available_without_login(self):

        response = self.client.get(
            "/api/jobs/public/"
        )

        self.assertEqual(response.status_code, 200)

    def test_only_active_jobs_returned(self):

        response = self.client.get(
            "/api/jobs/public/"
        )

        self.assertEqual(response.data["count"], 1)

        self.assertEqual(
            response.data["results"][0]["id"],
            self.active_job.id
        )

    def test_search_by_title(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"search": "Java"}
        )

        self.assertEqual(response.data["count"], 1)

    def test_search_by_skill(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"search": "PostgreSQL"}
        )

        self.assertEqual(response.data["count"], 1)

    def test_search_by_company(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"search": "Test Technologies"}
        )

        self.assertEqual(response.data["count"], 1)

    def test_search_no_results(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"search": "Nonexistent Job"}
        )

        self.assertEqual(response.data["count"], 0)

    def test_location_filter(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"location": "Pune"}
        )

        self.assertEqual(response.data["count"], 1)

    def test_job_type_filter(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"job_type": "FULL_TIME"}
        )

        self.assertEqual(response.data["count"], 1)

    def test_work_mode_filter(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"work_mode": "REMOTE"}
        )

        self.assertEqual(response.data["count"], 1)

    def test_salary_filter(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"min_salary": 500000}
        )

        self.assertEqual(response.data["count"], 1)

    def test_salary_no_match(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"min_salary": 1000000}
        )

        self.assertEqual(response.data["count"], 0)

    def test_experience_filter(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"experience": 2}
        )

        self.assertEqual(response.data["count"], 1)

    def test_invalid_experience(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"experience": -1}
        )

        self.assertEqual(response.status_code, 400)

    def test_invalid_salary_range(self):

        response = self.client.get(
            "/api/jobs/public/",
            {
                "min_salary": 900000,
                "max_salary": 400000
            }
        )

        self.assertEqual(response.status_code, 400)

    def test_invalid_job_type(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"job_type": "INVALID"}
        )

        self.assertEqual(response.status_code, 400)

    def test_invalid_sort(self):

        response = self.client.get(
            "/api/jobs/public/",
            {"sort": "invalid"}
        )

        self.assertEqual(response.status_code, 400)

    def test_pagination_response(self):

        response = self.client.get(
            "/api/jobs/public/"
        )

        self.assertIn("count", response.data)
        self.assertIn("next", response.data)
        self.assertIn("previous", response.data)
        self.assertIn("results", response.data)

    def test_active_job_details(self):

        response = self.client.get(
            f"/api/jobs/public/{self.active_job.id}/"
        )

        self.assertEqual(response.status_code, 200)

        self.assertIn(
            "company_details",
            response.data
        )

        self.assertIn(
            "PostgreSQL",
            response.data["required_skills"]
        )

    def test_draft_job_not_accessible(self):

        response = self.client.get(
            f"/api/jobs/public/{self.draft_job.id}/"
        )

        self.assertEqual(response.status_code, 404)

    def test_closed_job_not_accessible(self):

        response = self.client.get(
            f"/api/jobs/public/{self.closed_job.id}/"
        )

        self.assertEqual(response.status_code, 404)

    def test_recruiter_email_not_exposed(self):

        response = self.client.get(
            "/api/jobs/public/"
        )

        job = response.data["results"][0]

        self.assertNotIn("recruiter_email", job)
        self.assertNotIn("recruiter", job)

        self.assertNotIn(
            self.recruiter.email,
            str(response.data)
        )

    def test_public_api_is_read_only(self):

        response = self.client.post(
            "/api/jobs/public/",
            {"title": "Unauthorized Job"},
            format="json"
        )

        self.assertEqual(response.status_code, 405)

    def test_public_details_read_only(self):

        response = self.client.patch(
            f"/api/jobs/public/{self.active_job.id}/",
            {"title": "Modified Job"},
            format="json"
        )

        self.assertEqual(response.status_code, 405)