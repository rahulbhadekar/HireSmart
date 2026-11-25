
from django.test import SimpleTestCase

from recruiters.services.text_preprocessing_service import (
    normalize_text,
    tokenize_text,
    get_unique_tokens,
    get_term_frequencies,
    prepare_matching_text,
    get_preprocessing_summary,
)


class TextPreprocessingTests(SimpleTestCase):

    def test_lowercase_normalization(self):

        self.assertEqual(
            normalize_text("JAVA Python SQL"),
            "java python sql",
        )

    def test_technology_aliases(self):

        self.assertEqual(
            normalize_text(
                "React.js Node.js C++ C# Spring Boot"
            ),
            "reactjs nodejs cplusplus csharp springboot",
        )

    def test_stop_word_removal(self):

        self.assertEqual(
            tokenize_text(
                "We are looking for a Java Developer"
            ),
            ["java", "developer"],
        )

    def test_duplicate_tokens(self):

        self.assertEqual(
            get_unique_tokens("Java Java Python"),
            ["java", "python"],
        )

    def test_term_frequencies(self):

        result = get_term_frequencies(
            "Java Java Python"
        )

        self.assertAlmostEqual(
            result["java"],
            2 / 3,
        )

        self.assertAlmostEqual(
            result["python"],
            1 / 3,
        )

    def test_empty_text(self):

        self.assertEqual(
            tokenize_text(""),
            [],
        )

    def test_none_text(self):

        self.assertEqual(
            normalize_text(None),
            "",
        )

    def test_invalid_text_type(self):

        with self.assertRaises(TypeError):

            normalize_text(123)

    def test_email_and_url_removal(self):

        result = normalize_text(
            "Java test@example.com https://example.com"
        )

        self.assertEqual(
            result,
            "java",
        )

    def test_prepare_matching_text(self):

        self.assertEqual(
            prepare_matching_text(
                "A Java Developer with Spring Boot"
            ),
            "java developer springboot",
        )

    def test_preprocessing_summary(self):

        result = get_preprocessing_summary(
            "Java Java SQL"
        )

        self.assertEqual(
            result["total_tokens"],
            3,
        )

        self.assertEqual(
            result["unique_token_count"],
            2,
        )

    def test_rest_api_normalization(self):

        self.assertEqual(
            normalize_text("REST APIs REST API"),
            "restapi restapi",
        )



from types import SimpleNamespace
from datetime import datetime, timezone

from recruiters.services.candidate_data_service import (
    merge_candidate_skills,
    get_skill_sources,
    get_candidate_resume,
    get_latest_resume_analysis,
    get_resume_skills,
    get_candidate_experience,
    get_job_applications,
    extract_candidate_data,
)


class CandidateDataExtractionTests(SimpleTestCase):

    def test_merge_candidate_skills(self):

        result = merge_candidate_skills(
            ["Java", "SQL"],
            ["java", "Python"],
        )

        self.assertEqual(
            result,
            ["Java", "Python", "SQL"],
        )

    def test_empty_candidate_skills(self):

        self.assertEqual(
            merge_candidate_skills([], []),
            [],
        )

    def test_skill_sources(self):

        result = get_skill_sources(
            ["Java", "SQL"],
            ["java", "Python"],
        )

        sources = {
            item["skill"]: item["sources"]
            for item in result
        }

        self.assertEqual(
            sources["Java"],
            ["PROFILE", "RESUME"],
        )

        self.assertEqual(
            sources["Python"],
            ["RESUME"],
        )

        self.assertEqual(
            sources["SQL"],
            ["PROFILE"],
        )

    def test_candidate_without_resume(self):

        candidate = SimpleNamespace(
            resumes=SimpleNamespace(
                all=lambda: []
            )
        )

        self.assertIsNone(
            get_candidate_resume(candidate)
        )

    def test_primary_resume_priority(self):

        primary = SimpleNamespace(
            id=1,
            is_primary=True,
        )

        secondary = SimpleNamespace(
            id=2,
            is_primary=False,
        )

        candidate = SimpleNamespace(
            resumes=SimpleNamespace(
                all=lambda: [secondary, primary]
            )
        )

        self.assertEqual(
            get_candidate_resume(candidate),
            primary,
        )

    def test_latest_resume_fallback(self):

        old_resume = SimpleNamespace(
            id=1,
            is_primary=False,
            uploaded_at=datetime(
                2026, 1, 1,
                tzinfo=timezone.utc,
            ),
        )

        new_resume = SimpleNamespace(
            id=2,
            is_primary=False,
            uploaded_at=datetime(
                2026, 2, 1,
                tzinfo=timezone.utc,
            ),
        )

        candidate = SimpleNamespace(
            resumes=SimpleNamespace(
                all=lambda: [
                    old_resume,
                    new_resume,
                ]
            )
        )

        self.assertEqual(
            get_candidate_resume(candidate),
            new_resume,
        )

    def test_missing_resume_analysis(self):

        self.assertIsNone(
            get_latest_resume_analysis(None)
        )

    def test_resume_skill_extraction(self):

        analysis = SimpleNamespace(
            extracted_skills=[
                "Java",
                "java",
                "Python",
                None,
                "",
                123,
            ]
        )

        self.assertEqual(
            get_resume_skills(analysis),
            ["Java", "Python"],
        )

    def test_unknown_experience(self):

        candidate = SimpleNamespace(
            experience_years=0,
            experiences=SimpleNamespace(
                all=lambda: []
            ),
        )

        result = get_candidate_experience(
            candidate
        )

        self.assertIsNone(
            result["experience_years"]
        )

    def test_known_experience(self):

        candidate = SimpleNamespace(
            experience_years=2.5,
            experiences=SimpleNamespace(
                all=lambda: []
            ),
        )

        result = get_candidate_experience(
            candidate
        )

        self.assertEqual(
            result["experience_years"],
            2.5,
        )

    def test_unauthorized_job_access(self):

        job = SimpleNamespace(
            recruiter_id=1
        )

        recruiter = SimpleNamespace(
            id=2
        )

        with self.assertRaises(PermissionError):

            get_job_applications(
                job,
                recruiter,
            )

    def test_unauthorized_application_access(self):

        application = SimpleNamespace(
            job=SimpleNamespace(
                recruiter_id=1
            )
        )

        recruiter = SimpleNamespace(
            id=2
        )

        with self.assertRaises(PermissionError):

            extract_candidate_data(
                application,
                recruiter,
            )



from recruiters.services.job_requirements_service import (
    validate_job_ownership,
    get_configured_job_skills,
    get_description_skills,
    get_additional_description_skills,
    get_job_experience_requirements,
    get_job_matching_text,
    extract_job_requirements,
)


class JobRequirementsTests(SimpleTestCase):

    def create_mock_job(
        self,
        required=None,
        optional=None,
        minimum=1,
        maximum=3,
        description="Java and PostgreSQL",
    ):

        job_skills = []

        for skill in required or []:

            job_skills.append(
                SimpleNamespace(
                    skill=SimpleNamespace(
                        name=skill
                    ),
                    is_required=True,
                )
            )

        for skill in optional or []:

            job_skills.append(
                SimpleNamespace(
                    skill=SimpleNamespace(
                        name=skill
                    ),
                    is_required=False,
                )
            )

        return SimpleNamespace(
            id=1,
            recruiter_id=10,
            title="Java Backend Developer",
            company=SimpleNamespace(
                name="Test Company"
            ),
            description=description,
            location="Bhopal",
            job_type="FULL_TIME",
            work_mode="REMOTE",
            status="ACTIVE",
            min_experience=minimum,
            max_experience=maximum,
            job_skills=SimpleNamespace(
                select_related=lambda *args: job_skills
            ),
        )

    def test_authorized_job(self):

        job = self.create_mock_job()

        recruiter = SimpleNamespace(id=10)

        self.assertIsNone(
            validate_job_ownership(
                job,
                recruiter,
            )
        )

    def test_unauthorized_job(self):

        job = self.create_mock_job()

        recruiter = SimpleNamespace(id=20)

        with self.assertRaises(PermissionError):

            validate_job_ownership(
                job,
                recruiter,
            )

    def test_required_and_optional_skills(self):

        job = self.create_mock_job(
            required=["Java", "PostgreSQL"],
            optional=["Docker"],
        )

        result = get_configured_job_skills(
            job
        )

        self.assertEqual(
            result["total_required_skills"],
            2,
        )

        self.assertEqual(
            result["total_optional_skills"],
            1,
        )

        self.assertEqual(
            result["total_configured_skills"],
            3,
        )

    def test_duplicate_skill_priority(self):

        job = self.create_mock_job(
            required=["Java"],
            optional=["java", "Docker"],
        )

        result = get_configured_job_skills(
            job
        )

        self.assertEqual(
            result["required_skills"],
            ["Java"],
        )

        self.assertEqual(
            result["optional_skills"],
            ["Docker"],
        )

    def test_empty_job_skills(self):

        job = self.create_mock_job()

        result = get_configured_job_skills(
            job
        )

        self.assertEqual(
            result["total_configured_skills"],
            0,
        )

    def test_description_skill_extraction(self):

        job = self.create_mock_job(
            description=(
                "Experience with Java and PostgreSQL"
            )
        )

        result = get_description_skills(job)

        self.assertIn("Java", result)

        self.assertIn("PostgreSQL", result)

    def test_empty_description(self):

        job = self.create_mock_job(
            description=""
        )

        self.assertEqual(
            get_description_skills(job),
            [],
        )

    def test_additional_description_skills(self):

        result = (
            get_additional_description_skills(
                ["Java", "Python", "Docker"],
                ["Java"],
                ["Docker"],
            )
        )

        self.assertEqual(
            result,
            ["Python"],
        )

    def test_experience_requirements(self):

        job = self.create_mock_job(
            minimum=1,
            maximum=3,
        )

        result = (
            get_job_experience_requirements(job)
        )

        self.assertEqual(
            result["min_experience"],
            1.0,
        )

        self.assertEqual(
            result["max_experience"],
            3.0,
        )

        self.assertTrue(
            result["has_experience_requirement"]
        )

    def test_fresher_job(self):

        job = self.create_mock_job(
            minimum=0,
            maximum=1,
        )

        result = (
            get_job_experience_requirements(job)
        )

        self.assertFalse(
            result["has_experience_requirement"]
        )

    def test_invalid_experience_range(self):

        job = self.create_mock_job(
            minimum=5,
            maximum=2,
        )

        with self.assertRaises(ValueError):

            get_job_experience_requirements(job)

    def test_negative_experience(self):

        job = self.create_mock_job(
            minimum=-1,
            maximum=3,
        )

        with self.assertRaises(ValueError):

            get_job_experience_requirements(job)

    def test_matching_text(self):

        job = self.create_mock_job()

        result = get_job_matching_text(
            job,
            ["Java"],
            ["PostgreSQL"],
            ["Java", "Spring Boot"],
        )

        self.assertIn(
            "java",
            result.split(),
        )

        self.assertIn(
            "postgresql",
            result.split(),
        )

        self.assertIn(
            "springboot",
            result.split(),
        )

    def test_complete_job_requirements(self):

        job = self.create_mock_job(
            required=["Java", "PostgreSQL"],
            optional=["Docker"],
        )

        recruiter = SimpleNamespace(id=10)

        result = extract_job_requirements(
            job,
            recruiter,
        )

        self.assertEqual(
            result["job_id"],
            1,
        )

        self.assertEqual(
            result["total_required_skills"],
            2,
        )

        self.assertTrue(
            result["data_availability"][
                "has_configured_skills"
            ]
        )


from recruiters.services.candidate_matching_service import (
    calculate_percentage,
    get_missing_skills,
    match_additional_skills,
    build_skill_evidence,
    match_candidate_skills,
)


class CandidateSkillMatchingTests(SimpleTestCase):

    def create_candidate(self, skills=None):

        skills = skills or []

        return {
            "candidate_id": 1,

            "skills": skills,

            "skill_sources": [
                {
                    "skill": skill,
                    "sources": ["PROFILE"],
                }
                for skill in skills
            ],
        }

    def create_job(
        self,
        required=None,
        optional=None,
        additional=None,
    ):

        return {
            "job_id": 1,

            "required_skills":
                required or [],

            "optional_skills":
                optional or [],

            "additional_description_skills":
                additional or [],
        }

    def test_percentage_calculation(self):

        self.assertEqual(
            calculate_percentage(3, 4),
            75.0,
        )

    def test_percentage_without_requirements(self):

        self.assertIsNone(
            calculate_percentage(0, 0)
        )

    def test_perfect_required_match(self):

        candidate = self.create_candidate(
            ["Java", "PostgreSQL"]
        )

        job = self.create_job(
            required=["Java", "PostgreSQL"]
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            100.0,
        )

    def test_partial_required_match(self):

        candidate = self.create_candidate(
            ["Java"]
        )

        job = self.create_job(
            required=["Java", "PostgreSQL"]
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            50.0,
        )

    def test_required_optional_weighting(self):

        candidate = self.create_candidate(
            ["Java"]
        )

        job = self.create_job(
            required=["Java", "PostgreSQL"],
            optional=["Docker"],
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            40.0,
        )

    def test_perfect_weighted_match(self):

        candidate = self.create_candidate(
            ["Java", "PostgreSQL", "Docker"]
        )

        job = self.create_job(
            required=["Java", "PostgreSQL"],
            optional=["Docker"],
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            100.0,
        )

    def test_optional_only_match(self):

        candidate = self.create_candidate(
            ["Docker"]
        )

        job = self.create_job(
            optional=["Docker", "Python"]
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            50.0,
        )

    def test_no_matching_skills(self):

        candidate = self.create_candidate(
            ["Python"]
        )

        job = self.create_job(
            required=["Java"]
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            0.0,
        )

    def test_missing_candidate_information(self):

        candidate = self.create_candidate()

        job = self.create_job(
            required=["Java"]
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertIsNone(
            result["skill_score"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "INSUFFICIENT_CANDIDATE_DATA",
        )

    def test_no_job_requirements(self):

        candidate = self.create_candidate(
            ["Java"]
        )

        job = self.create_job()

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertIsNone(
            result["skill_score"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "NO_JOB_REQUIREMENTS",
        )

    def test_missing_required_skills(self):

        result = get_missing_skills(
            ["Java", "PostgreSQL"],
            ["java"],
        )

        self.assertEqual(
            result,
            ["PostgreSQL"],
        )

    def test_additional_skill_matching(self):

        result = match_additional_skills(
            ["Java", "SQL"],
            ["Java", "SQL", "Docker"],
        )

        self.assertEqual(
            result["matched_count"],
            2,
        )

        self.assertEqual(
            result["match_percentage"],
            66.67,
        )

    def test_additional_skills_do_not_reduce_score(self):

        candidate = self.create_candidate(
            ["Java"]
        )

        job = self.create_job(
            required=["Java"],
            additional=["Docker", "Python"],
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            100.0,
        )

        self.assertEqual(
            result["additional"][
                "match_percentage"
            ],
            0.0,
        )

    def test_skill_evidence(self):

        result = build_skill_evidence(
            ["Java"],
            [
                {
                    "skill": "java",
                    "sources": [
                        "PROFILE",
                        "RESUME",
                    ],
                }
            ],
        )

        self.assertEqual(
            result[0]["sources"],
            ["PROFILE", "RESUME"],
        )

    def test_case_insensitive_matching(self):

        candidate = self.create_candidate(
            ["java", "POSTGRESQL"]
        )

        job = self.create_job(
            required=["Java", "PostgreSQL"]
        )

        result = match_candidate_skills(
            candidate,
            job,
        )

        self.assertEqual(
            result["skill_score"],
            100.0,
        )


from decimal import Decimal

from recruiters.services.experience_matching_service import (
    normalize_experience,
    calculate_experience_gap,
    calculate_experience_score,
    match_candidate_experience,
)


class ExperienceMatchingTests(SimpleTestCase):

    def create_candidate(self, experience):

        return {
            "candidate_id": 1,

            "experience": {
                "experience_years": experience,
            },
        }

    def create_job(
        self,
        minimum=2,
        maximum=5,
    ):

        return {
            "job_id": 1,

            "experience": {
                "min_experience": minimum,
                "max_experience": maximum,
            },
        }

    def test_normalize_integer(self):

        self.assertEqual(
            normalize_experience(2),
            2.0,
        )

    def test_normalize_decimal(self):

        self.assertEqual(
            normalize_experience(
                Decimal("1.5")
            ),
            1.5,
        )

    def test_normalize_none(self):

        self.assertIsNone(
            normalize_experience(None)
        )

    def test_negative_experience(self):

        with self.assertRaises(ValueError):

            normalize_experience(-1)

    def test_invalid_experience(self):

        with self.assertRaises(ValueError):

            normalize_experience("invalid")

    def test_non_finite_experience(self):

        for value in [
            float("nan"),
            float("inf"),
            float("-inf"),
        ]:

            with self.subTest(value=value):

                with self.assertRaises(ValueError):

                    normalize_experience(value)

    def test_boolean_experience(self):

        with self.assertRaises(ValueError):

            normalize_experience(True)

    def test_perfect_experience_match(self):

        result = match_candidate_experience(
            self.create_candidate(2),
            self.create_job(),
        )

        self.assertEqual(
            result["experience_score"],
            100.0,
        )

        self.assertTrue(
            result["meets_minimum"]
        )

    def test_partial_experience_match(self):

        result = match_candidate_experience(
            self.create_candidate(1),
            self.create_job(),
        )

        self.assertEqual(
            result["experience_score"],
            50.0,
        )

        self.assertEqual(
            result["experience_gap"],
            1.0,
        )

    def test_fractional_experience(self):

        self.assertEqual(
            calculate_experience_score(
                1.5,
                2,
            ),
            75.0,
        )

    def test_confirmed_zero_experience(self):

        result = match_candidate_experience(
            self.create_candidate(0),
            self.create_job(),
        )

        self.assertEqual(
            result["experience_score"],
            0.0,
        )

        self.assertEqual(
            result["evaluation_status"],
            "BELOW_MINIMUM",
        )

    def test_unknown_experience(self):

        result = match_candidate_experience(
            self.create_candidate(None),
            self.create_job(),
        )

        self.assertIsNone(
            result["experience_score"]
        )

        self.assertIsNone(
            result["experience_gap"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "INSUFFICIENT_DATA",
        )

    def test_above_maximum_experience(self):

        result = match_candidate_experience(
            self.create_candidate(8),
            self.create_job(),
        )

        self.assertEqual(
            result["experience_score"],
            100.0,
        )

        self.assertEqual(
            result["evaluation_status"],
            "ABOVE_STATED_RANGE",
        )

        self.assertTrue(
            result["above_stated_range"]
        )

    def test_no_minimum_requirement(self):

        result = match_candidate_experience(
            self.create_candidate(2),
            self.create_job(
                minimum=0,
                maximum=3,
            ),
        )

        self.assertIsNone(
            result["experience_score"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "NO_MINIMUM_REQUIREMENT",
        )

    def test_no_maximum_requirement(self):

        result = match_candidate_experience(
            self.create_candidate(10),
            self.create_job(
                minimum=2,
                maximum=None,
            ),
        )

        self.assertEqual(
            result["experience_score"],
            100.0,
        )

        self.assertIsNone(
            result["above_stated_range"]
        )

    def test_invalid_job_range(self):

        with self.assertRaises(ValueError):

            match_candidate_experience(
                self.create_candidate(2),
                self.create_job(
                    minimum=5,
                    maximum=2,
                ),
            )

    def test_experience_gap(self):

        self.assertEqual(
            calculate_experience_gap(
                1.5,
                3,
            ),
            1.5,
        )

        self.assertEqual(
            calculate_experience_gap(
                5,
                3,
            ),
            0.0,
        )

    def test_missing_experience_details(self):

        result = match_candidate_experience(
            {"candidate_id": 1},
            self.create_job(),
        )

        self.assertIsNone(
            result["experience_score"]
        )

    def test_explanation_generation(self):

        result = match_candidate_experience(
            self.create_candidate(1),
            self.create_job(),
        )

        self.assertIn(
            "below the stated minimum",
            result["explanation"],
        )

    def test_data_availability(self):

        result = match_candidate_experience(
            self.create_candidate(None),
            self.create_job(),
        )

        self.assertFalse(
            result["data_availability"][
                "has_candidate_experience"
            ]
        )

        self.assertTrue(
            result["data_availability"][
                "has_experience_requirement"
            ]
        )



from recruiters.services.text_similarity_service import (
    tokenize_matching_text,
    calculate_term_frequency,
    calculate_inverse_document_frequency,
    build_tfidf_vector,
    calculate_vector_magnitude,
    calculate_cosine_similarity,
    compare_matching_text,
    match_candidate_text,
)


class TextSimilarityTests(SimpleTestCase):

    def test_tokenization(self):

        result = tokenize_matching_text(
            "Java Spring Boot REST API"
        )

        self.assertIn("java", result)

        self.assertIn("springboot", result)

        self.assertIn("restapi", result)

    def test_empty_tokenization(self):

        self.assertEqual(
            tokenize_matching_text(""),
            [],
        )

    def test_none_tokenization(self):

        self.assertEqual(
            tokenize_matching_text(None),
            [],
        )

    def test_invalid_text_type(self):

        with self.assertRaises(TypeError):

            tokenize_matching_text(123)

    def test_term_frequency(self):

        result = calculate_term_frequency(
            ["java", "java", "sql"]
        )

        self.assertAlmostEqual(
            result["java"],
            2 / 3,
        )

        self.assertAlmostEqual(
            result["sql"],
            1 / 3,
        )

    def test_empty_term_frequency(self):

        self.assertEqual(
            calculate_term_frequency([]),
            {},
        )

    def test_inverse_document_frequency(self):

        result = (
            calculate_inverse_document_frequency(
                [
                    ["java", "sql"],
                    ["java", "python"],
                ]
            )
        )

        self.assertEqual(
            result["java"],
            1.0,
        )

        self.assertGreater(
            result["python"],
            result["java"],
        )

    def test_empty_idf(self):

        self.assertEqual(
            calculate_inverse_document_frequency(
                []
            ),
            {},
        )

    def test_tfidf_vector(self):

        result = build_tfidf_vector(
            ["java", "java", "sql"],
            {
                "java": 1.0,
                "sql": 2.0,
            },
        )

        self.assertAlmostEqual(
            result["java"],
            2 / 3,
        )

        self.assertAlmostEqual(
            result["sql"],
            2 / 3,
        )

    def test_vector_magnitude(self):

        self.assertEqual(
            calculate_vector_magnitude(
                {
                    "java": 3,
                    "sql": 4,
                }
            ),
            5.0,
        )

    def test_identical_vectors(self):

        vector = {
            "java": 1.0,
            "sql": 1.0,
        }

        self.assertAlmostEqual(
            calculate_cosine_similarity(
                vector,
                vector,
            ),
            1.0,
        )

    def test_disjoint_vectors(self):

        result = calculate_cosine_similarity(
            {"java": 1.0},
            {"python": 1.0},
        )

        self.assertEqual(
            result,
            0.0,
        )

    def test_empty_vector(self):

        self.assertIsNone(
            calculate_cosine_similarity(
                {},
                {"java": 1.0},
            )
        )

    def test_perfect_text_match(self):

        result = compare_matching_text(
            "Java PostgreSQL Spring Boot",
            "Java PostgreSQL Spring Boot",
        )

        self.assertEqual(
            result["text_similarity_score"],
            100.0,
        )

    def test_partial_text_match(self):

        result = compare_matching_text(
            "Java Python",
            "Java PostgreSQL",
        )

        self.assertGreater(
            result["text_similarity_score"],
            0,
        )

        self.assertLess(
            result["text_similarity_score"],
            100,
        )

    def test_no_text_match(self):

        result = compare_matching_text(
            "Python Django",
            "Java PostgreSQL",
        )

        self.assertEqual(
            result["text_similarity_score"],
            0.0,
        )

    def test_missing_candidate_text(self):

        result = compare_matching_text(
            "",
            "Java PostgreSQL",
        )

        self.assertIsNone(
            result["text_similarity_score"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "INSUFFICIENT_CANDIDATE_DATA",
        )

    def test_missing_job_text(self):

        result = compare_matching_text(
            "Java PostgreSQL",
            "",
        )

        self.assertIsNone(
            result["text_similarity_score"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "NO_JOB_TEXT",
        )

    def test_shared_and_missing_terms(self):

        result = compare_matching_text(
            "Java Python",
            "Java PostgreSQL",
        )

        self.assertEqual(
            result["shared_terms"],
            ["java"],
        )

        self.assertEqual(
            result["missing_job_terms"],
            ["postgresql"],
        )

    def test_complete_candidate_similarity(self):

        candidate = {
            "candidate_id": 1,

            "skills": [
                "Java",
                "PostgreSQL",
                "Spring Boot",
            ],
        }

        job = {
            "job_id": 1,

            "required_skills": [
                "Java",
                "PostgreSQL",
            ],

            "optional_skills": [],

            "additional_description_skills": [
                "Spring Boot",
            ],
        }

        result = match_candidate_text(
            candidate,
            job,
        )

        self.assertEqual(
            result["text_similarity_score"],
            100.0,
        )

        self.assertEqual(
            result["algorithm"],
            "TF_IDF_COSINE",
        )

        self.assertEqual(
            result["candidate_id"],
            1,
        )

    def test_case_insensitive_similarity(self):

        result = compare_matching_text(
            "JAVA PostgreSQL",
            "java postgresql",
        )

        self.assertEqual(
            result["text_similarity_score"],
            100.0,
        )

    def test_word_order_independence(self):

        result = compare_matching_text(
            "Java SQL Python",
            "Python Java SQL",
        )

        self.assertEqual(
            result["text_similarity_score"],
            100.0,
        )

    def test_personal_data_not_used(self):

        candidate = {
            "candidate_id": 1,

            "full_name": "Test Candidate",

            "email": "test@example.com",

            "skills": ["Java"],
        }

        job = {
            "job_id": 1,

            "required_skills": ["Java"],
        }

        result = match_candidate_text(
            candidate,
            job,
        )

        self.assertEqual(
            result["candidate_term_count"],
            1,
        )

        self.assertEqual(
            result["text_similarity_score"],
            100.0,
        )



from recruiters.services.candidate_scoring_service import (
    validate_component_score,
    build_scoring_component,
    calculate_weighted_score,
    combine_matching_results,
    evaluate_candidate_match,
)


class WeightedScoringTests(SimpleTestCase):

    def test_valid_score(self):

        self.assertEqual(
            validate_component_score(75),
            75.0,
        )

    def test_none_score(self):

        self.assertIsNone(
            validate_component_score(None)
        )

    def test_invalid_scores(self):

        for value in [
            -1,
            101,
            "invalid",
            True,
            float("nan"),
            float("inf"),
        ]:

            with self.subTest(value=value):

                with self.assertRaises(ValueError):

                    validate_component_score(value)

    def test_invalid_weight(self):

        with self.assertRaises(ValueError):

            build_scoring_component(
                "skills",
                80,
                -10,
            )

    def test_available_component(self):

        result = build_scoring_component(
            "skills",
            80,
            70,
        )

        self.assertEqual(
            result["status"],
            "AVAILABLE",
        )

        self.assertEqual(
            result["weighted_points"],
            56.0,
        )

    def test_missing_component(self):

        result = build_scoring_component(
            "experience",
            None,
            20,
        )

        self.assertEqual(
            result["status"],
            "INSUFFICIENT_DATA",
        )

        self.assertIsNone(
            result["weighted_points"]
        )

    def test_not_applicable_component(self):

        result = build_scoring_component(
            "experience",
            None,
            20,
            applicable=False,
        )

        self.assertEqual(
            result["status"],
            "NOT_APPLICABLE",
        )

    def test_informational_component(self):

        result = build_scoring_component(
            "text_similarity",
            25.22,
            10,
            enabled=False,
        )

        self.assertEqual(
            result["status"],
            "INFORMATIONAL_ONLY",
        )

    def test_perfect_weighted_score(self):

        components = [

            build_scoring_component(
                "skills", 100, 70
            ),

            build_scoring_component(
                "experience", 100, 20
            ),

            build_scoring_component(
                "text_similarity", 100, 10
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertEqual(
            result["overall_score"],
            100.0,
        )

        self.assertEqual(
            result["evidence_coverage"],
            100.0,
        )

    def test_weighted_score_calculation(self):

        components = [

            build_scoring_component(
                "skills", 80, 70
            ),

            build_scoring_component(
                "experience", 60, 20
            ),

            build_scoring_component(
                "text_similarity", 50, 10
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertEqual(
            result["overall_score"],
            73.0,
        )

    def test_partial_evaluation(self):

        components = [

            build_scoring_component(
                "skills", 100, 70
            ),

            build_scoring_component(
                "experience", None, 20
            ),

            build_scoring_component(
                "text_similarity", 25.22, 10
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertIsNone(
            result["overall_score"]
        )

        self.assertEqual(
            result["available_evidence_score"],
            90.65,
        )

        self.assertEqual(
            result["evidence_coverage"],
            80.0,
        )

        self.assertEqual(
            result["evaluation_status"],
            "PARTIAL_EVALUATION",
        )

    def test_not_applicable_weight_excluded(self):

        components = [

            build_scoring_component(
                "skills", 80, 70
            ),

            build_scoring_component(
                "experience",
                None,
                20,
                applicable=False,
            ),

            build_scoring_component(
                "text_similarity", 80, 10
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertEqual(
            result["overall_score"],
            80.0,
        )

        self.assertEqual(
            result["evidence_coverage"],
            100.0,
        )

    def test_informational_weight_excluded(self):

        components = [

            build_scoring_component(
                "skills", 100, 70
            ),

            build_scoring_component(
                "experience", None, 20
            ),

            build_scoring_component(
                "text_similarity",
                25.22,
                10,
                enabled=False,
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertEqual(
            result["available_evidence_score"],
            100.0,
        )

        self.assertEqual(
            result["evidence_coverage"],
            77.78,
        )

        self.assertIsNone(
            result["overall_score"]
        )

    def test_confirmed_zero_score(self):

        components = [

            build_scoring_component(
                "skills", 0, 70
            ),

            build_scoring_component(
                "experience", 0, 20
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertEqual(
            result["overall_score"],
            0.0,
        )

        self.assertEqual(
            result["evidence_coverage"],
            100.0,
        )

    def test_all_scores_missing(self):

        components = [

            build_scoring_component(
                "skills", None, 70
            ),

            build_scoring_component(
                "experience", None, 20
            ),
        ]

        result = calculate_weighted_score(
            components
        )

        self.assertIsNone(
            result["overall_score"]
        )

        self.assertIsNone(
            result["available_evidence_score"]
        )

        self.assertEqual(
            result["evaluation_status"],
            "INSUFFICIENT_DATA",
        )

    def test_no_applicable_components(self):

        result = calculate_weighted_score(
            []
        )

        self.assertEqual(
            result["evaluation_status"],
            "NO_APPLICABLE_COMPONENTS",
        )

        self.assertIsNone(
            result["evidence_coverage"]
        )

    def test_inconsistent_candidate_ids(self):

        with self.assertRaises(ValueError):

            combine_matching_results(

                {
                    "candidate_id": 1,
                    "skill_score": 100,
                },

                {
                    "candidate_id": 2,
                    "experience_score": 100,
                },

                {
                    "candidate_id": 1,
                    "text_similarity_score": 100,
                },
            )

    def test_inconsistent_job_ids(self):

        with self.assertRaises(ValueError):

            combine_matching_results(

                {
                    "job_id": 1,
                    "skill_score": 100,
                },

                {
                    "job_id": 2,
                    "experience_score": 100,
                },

                {
                    "job_id": 1,
                    "text_similarity_score": 100,
                },
            )

    def test_complete_candidate_evaluation(self):

        candidate = {
            "candidate_id": 1,

            "skills": [
                "Java",
                "PostgreSQL",
            ],

            "experience": {
                "experience_years": 2,
            },
        }

        job = {
            "job_id": 1,

            "required_skills": [
                "Java",
                "PostgreSQL",
            ],

            "optional_skills": [],

            "experience": {
                "min_experience": 1,
                "max_experience": 3,
            },
        }

        result = evaluate_candidate_match(
            candidate,
            job,
        )

        self.assertEqual(
            result["scoring"]["overall_score"],
            100.0,
        )

        self.assertEqual(
            result["scoring"]["evaluation_status"],
            "COMPLETE_EVALUATION",
        )

        self.assertFalse(
            result["scoring"][
                "text_similarity_included"
            ]
        )

    def test_experimental_similarity_enabled(self):

        result = combine_matching_results(

            {"skill_score": 100},

            {"experience_score": 50},

            {"text_similarity_score": 80},

            include_text_similarity=True,
        )

        self.assertEqual(
            result["overall_score"],
            88.0,
        )

    def test_manual_review_required(self):

        result = calculate_weighted_score(
            [
                build_scoring_component(
                    "skills", 100, 70
                )
            ]
        )

        self.assertTrue(
            result["manual_review_required"]
        )



from recruiters.services.skill_gap_analysis_service import (
    normalize_skill_collection,
    get_skill_keys,
    exclude_existing_skills,
    calculate_skill_coverage,
    analyze_skill_category,
    build_skill_review_items,
    analyze_candidate_skill_gaps,
)


class SkillGapAnalysisTests(SimpleTestCase):

    def test_normalize_skills(self):

        result = normalize_skill_collection(
            ["Java", "java", "Python", None, ""]
        )

        self.assertEqual(
            result,
            ["Java", "Python"],
        )

    def test_empty_skill_collection(self):

        self.assertEqual(
            normalize_skill_collection(None),
            [],
        )

    def test_invalid_skill_collection(self):

        with self.assertRaises(TypeError):

            normalize_skill_collection("Java")

    def test_skill_keys(self):

        self.assertEqual(
            get_skill_keys(["Java", "JAVA"]),
            {"java"},
        )

    def test_exclude_existing_skills(self):

        result = exclude_existing_skills(
            ["Java", "Python"],
            ["java"],
        )

        self.assertEqual(
            result,
            ["Python"],
        )

    def test_skill_coverage(self):

        self.assertEqual(
            calculate_skill_coverage(3, 4),
            75.0,
        )

    def test_zero_requirements(self):

        self.assertIsNone(
            calculate_skill_coverage(0, 0)
        )

    def test_invalid_skill_counts(self):

        with self.assertRaises(ValueError):

            calculate_skill_coverage(5, 3)

    def test_perfect_category_match(self):

        result = analyze_skill_category(
            ["Java", "SQL"],
            ["Java", "SQL"],
            "REQUIRED",
        )

        self.assertEqual(
            result["coverage"],
            100.0,
        )

        self.assertEqual(
            result["not_detected_count"],
            0,
        )

    def test_partial_category_match(self):

        result = analyze_skill_category(
            ["Java"],
            ["Java", "Python"],
            "REQUIRED",
        )

        self.assertEqual(
            result["coverage"],
            50.0,
        )

        self.assertEqual(
            result["not_detected_skills"],
            ["Python"],
        )

    def test_no_matching_skills(self):

        result = analyze_skill_category(
            ["Python"],
            ["Java"],
            "REQUIRED",
        )

        self.assertEqual(
            result["coverage"],
            0.0,
        )

    def test_unknown_candidate_skills(self):

        result = analyze_skill_category(
            [],
            ["Java"],
            "REQUIRED",
        )

        self.assertIsNone(
            result["coverage"]
        )

        self.assertEqual(
            result["unconfirmed_skills"],
            ["Java"],
        )

        self.assertEqual(
            result["not_detected_skills"],
            [],
        )

    def test_no_category_requirements(self):

        result = analyze_skill_category(
            ["Java"],
            [],
            "OPTIONAL",
        )

        self.assertEqual(
            result["evaluation_status"],
            "NOT_APPLICABLE",
        )

    def test_invalid_category(self):

        with self.assertRaises(ValueError):

            analyze_skill_category(
                ["Java"],
                ["Java"],
                "INVALID",
            )

    def test_review_priority(self):

        categories = [

            analyze_skill_category(
                ["Java"],
                ["Docker"],
                "OPTIONAL",
            ),

            analyze_skill_category(
                ["Java"],
                ["Python"],
                "REQUIRED",
            ),

            analyze_skill_category(
                ["Java"],
                ["SQL"],
                "ADDITIONAL",
            ),
        ]

        result = build_skill_review_items(
            categories
        )

        self.assertEqual(
            [item["priority"] for item in result],
            ["HIGH", "MEDIUM", "LOW"],
        )

    def test_complete_gap_analysis(self):

        candidate = {
            "candidate_id": 1,

            "skills": [
                "Java",
                "PostgreSQL",
                "Spring Boot",
            ],
        }

        job = {
            "job_id": 1,

            "required_skills": [
                "Java",
                "PostgreSQL",
            ],

            "optional_skills": [
                "Docker",
            ],

            "additional_description_skills": [
                "Spring Boot",
            ],
        }

        result = analyze_candidate_skill_gaps(
            candidate,
            job,
        )

        self.assertEqual(
            result["summary"][
                "overall_skill_coverage"
            ],
            75.0,
        )

        self.assertEqual(
            result["summary"][
                "required_skill_coverage"
            ],
            100.0,
        )

        self.assertEqual(
            result["summary"][
                "total_not_detected_skills"
            ],
            1,
        )

    def test_duplicate_requirement_priority(self):

        result = analyze_candidate_skill_gaps(

            {"skills": ["Java"]},

            {
                "required_skills": ["Java"],

                "optional_skills": ["java"],

                "additional_description_skills": [
                    "JAVA",
                ],
            },
        )

        self.assertEqual(
            result["summary"]["total_job_skills"],
            1,
        )

    def test_other_candidate_skills(self):

        result = analyze_candidate_skill_gaps(

            {
                "skills": [
                    "Java",
                    "Python",
                ],
            },

            {
                "required_skills": ["Java"],
            },
        )

        self.assertEqual(
            result["other_candidate_skills"],
            ["Python"],
        )

    def test_no_job_requirements(self):

        result = analyze_candidate_skill_gaps(
            {"skills": ["Java"]},
            {},
        )

        self.assertEqual(
            result["evaluation_status"],
            "NO_JOB_REQUIREMENTS",
        )

        self.assertIsNone(
            result["summary"][
                "overall_skill_coverage"
            ]
        )

    def test_insufficient_candidate_data(self):

        result = analyze_candidate_skill_gaps(

            {"skills": []},

            {
                "required_skills": ["Java"],
            },
        )

        self.assertEqual(
            result["evaluation_status"],
            "INSUFFICIENT_DATA",
        )

        self.assertEqual(
            result["summary"][
                "total_unconfirmed_skills"
            ],
            1,
        )

    def test_manual_review_required(self):

        result = analyze_candidate_skill_gaps(

            {"skills": ["Java"]},

            {"required_skills": ["Java"]},
        )

        self.assertTrue(
            result["manual_review_required"]
        )



from recruiters.services.match_explanation_service import (
    format_score,
    format_skill_names,
    generate_strengths,
    generate_skill_review_areas,
    generate_missing_information,
    generate_experience_explanation,
    generate_text_explanation,
    generate_score_explanation,
    generate_match_explanation,
    evaluate_candidate_with_explanation,
)


class MatchExplanationTests(SimpleTestCase):

    def setUp(self):

        self.candidate = {

            "candidate_id": 1,

            "skills": [
                "Java",
                "PostgreSQL",
                "Spring Boot",
            ],

            "experience": {
                "experience_years": None,
            },
        }

        self.job = {

            "job_id": 1,

            "required_skills": [
                "Java",
                "PostgreSQL",
            ],

            "optional_skills": [
                "Docker",
            ],

            "additional_description_skills": [
                "Spring Boot",
                "OOP",
            ],

            "experience": {
                "min_experience": 1,
                "max_experience": 3,
            },
        }

    def get_result(self):

        return evaluate_candidate_with_explanation(
            self.candidate,
            self.job,
        )

    def test_format_score(self):

        self.assertEqual(
            format_score(75),
            "75.00%",
        )

    def test_format_missing_score(self):

        self.assertEqual(
            format_score(None),
            "N/A",
        )

    def test_format_empty_skills(self):

        self.assertEqual(
            format_skill_names([]),
            "",
        )

    def test_format_single_skill(self):

        self.assertEqual(
            format_skill_names(["Java"]),
            "Java",
        )

    def test_format_multiple_skills(self):

        self.assertEqual(
            format_skill_names(
                ["Java", "SQL", "Python"]
            ),
            "Java, SQL and Python",
        )

    def test_detected_strengths(self):

        result = self.get_result()

        strengths = result[
            "explanation"
        ]["strengths"]

        self.assertTrue(

            any(

                "Java" in item["skills"]

                for item in strengths
            )
        )

    def test_required_skill_strength(self):

        result = self.get_result()

        strengths = result[
            "explanation"
        ]["strengths"]

        self.assertTrue(

            any(

                item["type"]
                == "REQUIRED_SKILL_COVERAGE"

                for item in strengths
            )
        )

    def test_skill_review_areas(self):

        result = self.get_result()

        review_areas = result[
            "explanation"
        ]["review_areas"]

        skills = {

            item["skill"]

            for item in review_areas
        }

        self.assertIn("Docker", skills)

        self.assertIn("OOP", skills)

    def test_review_priority(self):

        result = self.get_result()

        review_areas = result[
            "explanation"
        ]["review_areas"]

        priorities = {

            item["skill"]: item["priority"]

            for item in review_areas
        }

        self.assertEqual(
            priorities["Docker"],
            "MEDIUM",
        )

        self.assertEqual(
            priorities["OOP"],
            "LOW",
        )

    def test_missing_experience_information(self):

        result = self.get_result()

        missing = result[
            "explanation"
        ]["missing_information"]

        self.assertTrue(

            any(

                item["component"]
                == "experience"

                for item in missing
            )
        )

    def test_unknown_experience_explanation(self):

        result = self.get_result()

        message = result[
            "explanation"
        ]["experience_explanation"]

        self.assertIn(
            "unavailable",
            message,
        )

    def test_complete_experience_explanation(self):

        self.candidate["experience"] = {
            "experience_years": 2,
        }

        result = self.get_result()

        self.assertIn(

            "satisfies",

            result["explanation"][
                "experience_explanation"
            ],
        )

    def test_partial_experience_explanation(self):

        self.candidate["experience"] = {
            "experience_years": 0.5,
        }

        result = self.get_result()

        self.assertIn(

            "below",

            result["explanation"][
                "experience_explanation"
            ],
        )

    def test_no_experience_requirement(self):

        self.job["experience"] = {
            "min_experience": 0,
            "max_experience": 3,
        }

        result = self.get_result()

        self.assertIn(

            "No applicable",

            result["explanation"][
                "experience_explanation"
            ],
        )

    def test_informational_text_similarity(self):

        result = self.get_result()

        self.assertIn(

            "informational only",

            result["explanation"][
                "text_explanation"
            ],
        )

    def test_partial_score_explanation(self):

        result = self.get_result()

        self.assertIn(

            "unavailable",

            result["explanation"][
                "score_explanation"
            ],
        )

        self.assertIsNone(

            result["scoring"][
                "overall_score"
            ]
        )

    def test_complete_score_explanation(self):

        self.candidate["experience"] = {
            "experience_years": 2,
        }

        result = self.get_result()

        self.assertIn(

            "overall match score is",

            result["explanation"][
                "score_explanation"
            ],
        )

    def test_insufficient_score_explanation(self):

        result = generate_score_explanation({

            "evaluation_status":
                "INSUFFICIENT_DATA",

            "overall_score": None,

            "available_evidence_score": None,

            "evidence_coverage": 0,
        })

        self.assertIn(
            "Insufficient information",
            result,
        )

    def test_inconsistent_candidate_ids(self):

        result = self.get_result()

        gap = dict(
            result["skill_gap_analysis"]
        )

        gap["candidate_id"] = 999

        with self.assertRaises(ValueError):

            generate_match_explanation(
                result,
                gap,
            )

    def test_inconsistent_job_ids(self):

        result = self.get_result()

        gap = dict(
            result["skill_gap_analysis"]
        )

        gap["job_id"] = 999

        with self.assertRaises(ValueError):

            generate_match_explanation(
                result,
                gap,
            )

    def test_manual_review_required(self):

        result = self.get_result()

        self.assertTrue(

            result["explanation"][
                "manual_review_required"
            ]
        )

    def test_rule_based_explanation_type(self):

        result = self.get_result()

        self.assertEqual(

            result["explanation"][
                "explanation_type"
            ],

            "RULE_BASED",
        )

    def test_complete_explanation_structure(self):

        result = self.get_result()

        self.assertIn(
            "scoring",
            result,
        )

        self.assertIn(
            "skill_gap_analysis",
            result,
        )

        self.assertIn(
            "explanation",
            result,
        )

        self.assertIn(
            "summary",
            result["explanation"],
        )

        self.assertIn(
            "disclaimer",
            result["explanation"],
        )

    def test_explanation_does_not_use_personal_data(self):

        self.candidate["email"] = (
            "private@example.com"
        )

        self.candidate["phone"] = (
            "9999999999"
        )

        result = self.get_result()

        explanation = str(
            result["explanation"]
        )

        self.assertNotIn(
            "private@example.com",
            explanation,
        )

        self.assertNotIn(
            "9999999999",
            explanation,
        )



from types import SimpleNamespace

from unittest.mock import patch

from django.core.exceptions import ObjectDoesNotExist

from recruiters.services.candidate_data_service import (
    get_candidate_access_status,
    extract_candidate_data,
)

from recruiters.services.candidate_ranking_service import (
    rank_complete_evaluations,
    group_candidate_results,
    generate_matching_statistics,
    build_candidate_result,
    get_job_candidate_rankings,
    get_candidate_match_details,
)


class CandidatePrivacyTests(SimpleTestCase):

    def make_candidate(
        self,
        active=True,
        visible=True,
    ):

        return SimpleNamespace(

            id=1,

            user=SimpleNamespace(
                is_active=active,
            ),

            settings=SimpleNamespace(
                profile_visibility=visible,
            ),
        )

    def make_application(self, candidate):

        return SimpleNamespace(

            id=1,

            job_id=1,

            job=SimpleNamespace(
                recruiter_id=3,
            ),

            candidate=candidate,

            status="REVIEWING",

            applied_at=None,
        )

    def test_visible_active_profile(self):

        candidate = self.make_candidate()

        self.assertEqual(

            get_candidate_access_status(candidate),

            "PROFILE_AVAILABLE",
        )

    def test_private_profile(self):

        candidate = self.make_candidate(
            visible=False
        )

        self.assertEqual(

            get_candidate_access_status(candidate),

            "PROFILE_RESTRICTED",
        )

    def test_inactive_account(self):

        candidate = self.make_candidate(
            active=False
        )

        self.assertEqual(

            get_candidate_access_status(candidate),

            "ACCOUNT_INACTIVE",
        )

    def test_missing_settings(self):

        candidate = self.make_candidate()

        candidate.settings = None

        self.assertEqual(

            get_candidate_access_status(candidate),

            "SETTINGS_NOT_CONFIGURED",
        )

    def test_missing_settings_relation(self):

        class CandidateWithoutSettings:

            user = SimpleNamespace(
                is_active=True
            )

            @property
            def settings(self):

                raise ObjectDoesNotExist()

        self.assertEqual(

            get_candidate_access_status(
                CandidateWithoutSettings()
            ),

            "SETTINGS_NOT_CONFIGURED",
        )

    def test_private_profile_not_read(self):

        candidate = self.make_candidate(
            visible=False
        )

        application = self.make_application(
            candidate
        )

        recruiter = SimpleNamespace(id=3)

        with patch(
            "recruiters.services.candidate_data_service."
            "get_candidate_profile_skills"
        ) as read_skills, patch(
            "recruiters.services.candidate_data_service."
            "get_candidate_experience"
        ) as read_experience:

            result = extract_candidate_data(
                application,
                recruiter,
            )

            read_skills.assert_not_called()

            read_experience.assert_not_called()

        self.assertEqual(result["skills"], [])

        self.assertIsNone(
            result["experience"]["experience_years"]
        )

    def test_resume_not_accessed(self):

        candidate = self.make_candidate()

        application = self.make_application(
            candidate
        )

        recruiter = SimpleNamespace(id=3)

        with patch(
            "recruiters.services.candidate_data_service."
            "get_candidate_profile_skills",
            return_value=["Java"],
        ), patch(
            "recruiters.services.candidate_data_service."
            "get_candidate_experience",
            return_value={"experience_years": 2},
        ), patch(
            "recruiters.services.candidate_data_service."
            "get_candidate_resume"
        ) as read_resume, patch(
            "recruiters.services.candidate_data_service."
            "get_latest_resume_analysis"
        ) as read_analysis:

            result = extract_candidate_data(
                application,
                recruiter,
            )

            read_resume.assert_not_called()

            read_analysis.assert_not_called()

        self.assertEqual(
            result["skills"],
            ["Java"],
        )

        self.assertFalse(
            result["privacy"]["resume_access_allowed"]
        )

        self.assertIsNone(
            result["resume"]["has_resume"]
        )

    def test_unauthorized_recruiter(self):

        application = self.make_application(
            self.make_candidate()
        )

        recruiter = SimpleNamespace(id=999)

        with self.assertRaises(PermissionError):

            extract_candidate_data(
                application,
                recruiter,
            )


class CandidateRankingTests(SimpleTestCase):

    def make_result(
        self,
        application_id,
        score=None,
        status="COMPLETE_EVALUATION",
    ):

        return {

            "application_id": application_id,

            "candidate_id": application_id,

            "overall_score": score,

            "evaluation_status": status,

            "rank": None,
        }

    def test_descending_ranking(self):

        results = [

            self.make_result(1, 70),

            self.make_result(2, 95),

            self.make_result(3, 85),
        ]

        ranked = rank_complete_evaluations(
            results
        )

        self.assertEqual(

            [
                item["overall_score"]
                for item in ranked
            ],

            [95, 85, 70],
        )

    def test_equal_scores_equal_rank(self):

        results = [

            self.make_result(1, 95),

            self.make_result(2, 85),

            self.make_result(3, 85),

            self.make_result(4, 70),
        ]

        ranked = rank_complete_evaluations(
            results
        )

        self.assertEqual(

            [item["rank"] for item in ranked],

            [1, 2, 2, 4],
        )

    def test_partial_not_ranked(self):

        result = self.make_result(
            1,
            None,
            "PARTIAL_EVALUATION",
        )

        result["available_evidence_score"] = 100

        self.assertEqual(

            rank_complete_evaluations([result]),

            [],
        )

    def test_zero_score_ranked(self):

        ranked = rank_complete_evaluations(
            [self.make_result(1, 0)]
        )

        self.assertEqual(
            ranked[0]["rank"],
            1,
        )

    def test_original_results_not_modified(self):

        result = self.make_result(1, 90)

        rank_complete_evaluations([result])

        self.assertIsNone(
            result["rank"]
        )

    def test_group_all_statuses(self):

        results = [

            self.make_result(1, 90),

            self.make_result(
                2, None, "PARTIAL_EVALUATION"
            ),

            self.make_result(
                3, None, "INSUFFICIENT_DATA"
            ),

            self.make_result(
                4, None, "NO_APPLICABLE_COMPONENTS"
            ),

            self.make_result(
                5, None, "ACCESS_RESTRICTED"
            ),
        ]

        groups = group_candidate_results(
            results
        )

        self.assertTrue(

            all(
                len(group) == 1
                for group in groups.values()
            )
        )

    def test_unknown_status(self):

        with self.assertRaises(ValueError):

            group_candidate_results([

                self.make_result(
                    1, None, "UNKNOWN"
                ),
            ])

    def test_invalid_complete_evaluation(self):

        with self.assertRaises(ValueError):

            group_candidate_results([

                self.make_result(1, None),
            ])

    def test_matching_statistics(self):

        groups = group_candidate_results([

            self.make_result(1, 90),

            self.make_result(2, 80),

            self.make_result(
                3, None, "PARTIAL_EVALUATION"
            ),
        ])

        result = generate_matching_statistics(
            groups
        )

        self.assertEqual(
            result["total_applicants"],
            3,
        )

        self.assertEqual(
            result["ranked_candidates"],
            2,
        )

        self.assertEqual(
            result["unranked_candidates"],
            1,
        )

        self.assertEqual(
            result["average_complete_score"],
            85.0,
        )

        self.assertEqual(
            result["highest_complete_score"],
            90,
        )

    def test_empty_statistics(self):

        groups = group_candidate_results([])

        result = generate_matching_statistics(
            groups
        )

        self.assertEqual(
            result["total_applicants"],
            0,
        )

        self.assertIsNone(
            result["average_complete_score"]
        )

    def test_restricted_profile_not_evaluated(self):

        application = SimpleNamespace(
            job_id=1
        )

        candidate_data = {

            "candidate_id": 1,

            "application_id": 1,

            "application_status": "REVIEWING",

            "applied_at": None,

            "privacy": {
                "profile_access_allowed": False,
                "resume_access_allowed": False,
            },
        }

        with patch(
            "recruiters.services.candidate_ranking_service."
            "extract_candidate_data",
            return_value=candidate_data,
        ), patch(
            "recruiters.services.candidate_ranking_service."
            "evaluate_candidate_with_explanation"
        ) as evaluate:

            result = build_candidate_result(
                application,
                SimpleNamespace(id=3),
                {"job_id": 1},
            )

            evaluate.assert_not_called()

        self.assertEqual(
            result["evaluation_status"],
            "ACCESS_RESTRICTED",
        )

        self.assertIsNone(result["matching"])

        self.assertIsNone(result["overall_score"])

    def test_unauthorized_job_ranking(self):

        job = SimpleNamespace(
            recruiter_id=3
        )

        recruiter = SimpleNamespace(
            id=999
        )

        with self.assertRaises(PermissionError):

            get_job_candidate_rankings(
                job,
                recruiter,
            )

    def test_unauthorized_candidate_details(self):

        job = SimpleNamespace(
            recruiter_id=3
        )

        recruiter = SimpleNamespace(
            id=999
        )

        with self.assertRaises(PermissionError):

            get_candidate_match_details(
                job,
                recruiter,
                candidate_id=1,
            )
