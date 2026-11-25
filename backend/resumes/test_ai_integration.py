from types import SimpleNamespace

from django.test import SimpleTestCase

from .skill_normalizer import normalize_skills

from .skill_extractor import extract_skills

from .job_matching_service import match_skills

from .match_score_service import (
    calculate_match_score,
)

from .missing_skills_service import (
    detect_missing_skills,
)

from .feedback_service import (
    generate_resume_feedback,
)

from .skill_gap_service import (
    get_learning_priority,
)

from .learning_resources import (
    get_learning_resource,
)

from .improvement_service import (
    generate_improvement_suggestions,
)

from .recommendation_service import rank_jobs


class AIIntegrationTests(SimpleTestCase):

    def test_skill_normalization(self):

        skills = normalize_skills([
            "Java",
            "java",
            " JAVA ",
            "Python",
        ])

        self.assertEqual(
            skills,
            ["Java", "Python"]
        )

    def test_skill_extraction(self):

        text = (
            "Developed applications using Java, "
            "Python and PostgreSQL."
        )

        skills = extract_skills(text)

        self.assertIn("Java", skills)

        self.assertIn("Python", skills)

        self.assertIn("PostgreSQL", skills)

    def test_complete_job_matching_workflow(self):

        matching = match_skills(

            resume_skills=["Java"],

            required_skills=[
                "Java",
                "PostgreSQL",
            ],

            optional_skills=["Docker"],
        )

        score = calculate_match_score(
            matching
        )

        missing = detect_missing_skills(
            matching
        )

        feedback = generate_resume_feedback(
            matching
        )

        self.assertEqual(score, 40.0)

        self.assertEqual(
            missing["missing_required_skills"],
            ["PostgreSQL"]
        )

        self.assertEqual(
            missing["missing_optional_skills"],
            ["Docker"]
        )

        self.assertIn(
            "PostgreSQL",
            feedback
        )

    def test_perfect_job_match(self):

        matching = match_skills(

            resume_skills=[
                "Java",
                "PostgreSQL",
                "Docker",
            ],

            required_skills=[
                "Java",
                "PostgreSQL",
            ],

            optional_skills=["Docker"],
        )

        score = calculate_match_score(
            matching
        )

        missing = detect_missing_skills(
            matching
        )

        self.assertEqual(score, 100.0)

        self.assertEqual(
            missing["missing_skills"],
            []
        )

    def test_no_job_requirements(self):

        matching = match_skills(

            resume_skills=["Java"],

            required_skills=[],

            optional_skills=[],
        )

        self.assertIsNone(
            calculate_match_score(matching)
        )

    def test_learning_priority(self):

        self.assertEqual(
            get_learning_priority(5, 10),
            "HIGH"
        )

        self.assertEqual(
            get_learning_priority(3, 10),
            "MEDIUM"
        )

        self.assertEqual(
            get_learning_priority(1, 10),
            "LOW"
        )

    def test_learning_resources(self):

        resource = get_learning_resource(
            "PostgreSQL"
        )

        self.assertEqual(
            resource["category"],
            "Database"
        )

        self.assertTrue(
            resource["resource_url"]
        )

        self.assertTrue(
            resource["learning_path"]
        )

    def test_unknown_learning_resource(self):

        resource = get_learning_resource(
            "Unknown Technology"
        )

        self.assertEqual(
            resource["category"],
            "General"
        )

        self.assertIsNone(
            resource["resource_url"]
        )

        self.assertTrue(
            resource["learning_path"]
        )

    def test_resume_improvement_report(self):

        analysis = SimpleNamespace(

            id=999,

            resume_id=999,

            job_id=1,

            extracted_text=(
                "Summary\n"
                "Software developer\n\n"
                "Skills\n"
                "Java and Python\n\n"
                "Education\n"
                "Bachelor of Technology\n\n"
                "Projects\n"
                "Developed and implemented "
                "a backend application.\n"
            ),

            extracted_skills=[
                "Java",
                "Python",
            ],

            missing_skills=[
                "PostgreSQL",
            ],

            match_score=50.0,
        )

        report = (
            generate_improvement_suggestions(
                analysis
            )
        )

        self.assertGreaterEqual(
            report["resume_quality_score"],
            0
        )

        self.assertLessEqual(
            report["resume_quality_score"],
            100
        )

        self.assertEqual(
            report["job_match_score"],
            50.0
        )

        self.assertTrue(
            any(
                item["category"] == "JOB_SKILL_GAP"
                for item in report["suggestions"]
            )
        )

    def test_empty_resume_content(self):

        analysis = SimpleNamespace(
            extracted_text=""
        )

        with self.assertRaises(ValueError):

            generate_improvement_suggestions(
                analysis
            )

    def test_job_recommendation_ranking(self):

        def create_mock_job(job_id, skills):

            job_skills = [

                SimpleNamespace(
                    skill=SimpleNamespace(
                        name=skill
                    ),
                    is_required=True
                )

                for skill in skills
            ]

            return SimpleNamespace(

                id=job_id,

                title=f"Developer {job_id}",

                company=SimpleNamespace(
                    name="Test Company"
                ),

                location="Bhopal",

                job_type="FULL_TIME",

                work_mode="REMOTE",

                job_skills=SimpleNamespace(
                    all=lambda: job_skills
                ),
            )

        jobs = [

            create_mock_job(
                1,
                ["Java", "PostgreSQL"]
            ),

            create_mock_job(
                2,
                ["Java"]
            ),
        ]

        recommendations = rank_jobs(

            resume_skills=["Java"],

            jobs=jobs,

            min_score=0,

            limit=10,
        )

        self.assertEqual(
            len(recommendations),
            2
        )

        self.assertEqual(
            recommendations[0]["job_id"],
            2
        )

        self.assertEqual(
            recommendations[0]["match_score"],
            100.0
        )

        self.assertEqual(
            recommendations[1]["match_score"],
            50.0
        )

        filtered = rank_jobs(

            resume_skills=["Java"],

            jobs=jobs,

            min_score=75,

            limit=10,
        )

        self.assertEqual(
            len(filtered),
            1
        )

        self.assertEqual(
            filtered[0]["job_id"],
            2
        )