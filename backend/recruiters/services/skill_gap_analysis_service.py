
from resumes.skill_normalizer import (
    normalize_skills,
    create_skill_key,
)


# ==========================================
# Configuration
# ==========================================

SKILL_GAP_VERSION = "1.0"

REVIEW_PRIORITIES = {
    "REQUIRED": "HIGH",
    "OPTIONAL": "MEDIUM",
    "ADDITIONAL": "LOW",
}


# ==========================================
# Normalize Skill Collection
# ==========================================

def normalize_skill_collection(skills):

    if skills is None:
        return []

    if not isinstance(skills, (list, tuple)):
        raise TypeError(
            "Skills must be a list or tuple."
        )

    return normalize_skills([
        skill
        for skill in skills
        if isinstance(skill, str)
        and skill.strip()
    ])


# ==========================================
# Create Skill Key Set
# ==========================================

def get_skill_keys(skills):

    return {
        create_skill_key(skill)

        for skill in normalize_skill_collection(
            skills
        )
    }


# ==========================================
# Remove Duplicate Requirements
# ==========================================

def exclude_existing_skills(
    skills,
    excluded_skills,
):

    excluded_keys = get_skill_keys(
        excluded_skills
    )

    return [

        skill

        for skill in normalize_skill_collection(
            skills
        )

        if create_skill_key(skill)
        not in excluded_keys
    ]


# ==========================================
# Calculate Skill Coverage
# ==========================================

def calculate_skill_coverage(
    matched_count,
    total_count,
):

    if (
        matched_count < 0
        or total_count < 0
        or matched_count > total_count
    ):

        raise ValueError(
            "Invalid skill counts."
        )

    if total_count == 0:
        return None

    return round(
        matched_count / total_count * 100,
        2,
    )


# ==========================================
# Analyze Individual Skill Category
# ==========================================

def analyze_skill_category(
    candidate_skills,
    job_skills,
    category,
):

    if category not in REVIEW_PRIORITIES:

        raise ValueError(
            "Invalid skill category."
        )

    candidate_skills = (
        normalize_skill_collection(
            candidate_skills
        )
    )

    job_skills = normalize_skill_collection(
        job_skills
    )

    candidate_keys = get_skill_keys(
        candidate_skills
    )

    matched_skills = []

    not_detected_skills = []

    unconfirmed_skills = []

    for skill in job_skills:

        if not candidate_skills:

            unconfirmed_skills.append(skill)

        elif create_skill_key(skill) in candidate_keys:

            matched_skills.append(skill)

        else:

            not_detected_skills.append(skill)

    total_count = len(job_skills)

    matched_count = len(matched_skills)

    if not job_skills:

        status = "NOT_APPLICABLE"

        coverage = None

    elif not candidate_skills:

        status = "INSUFFICIENT_DATA"

        coverage = None

    else:

        status = "EVALUATED"

        coverage = calculate_skill_coverage(
            matched_count,
            total_count,
        )

    return {
        "category": category,

        "evaluation_status": status,

        "total_skills": total_count,

        "matched_skills": matched_skills,

        "matched_count": matched_count,

        "not_detected_skills":
            not_detected_skills,

        "not_detected_count":
            len(not_detected_skills),

        "unconfirmed_skills":
            unconfirmed_skills,

        "unconfirmed_count":
            len(unconfirmed_skills),

        "coverage": coverage,

        "review_priority":
            REVIEW_PRIORITIES[category],
    }


# ==========================================
# Generate Skill Review Items
# ==========================================

def build_skill_review_items(categories):

    review_items = []

    for category in categories:

        for skill in category[
            "not_detected_skills"
        ]:

            review_items.append({

                "skill": skill,

                "category":
                    category["category"],

                "priority":
                    category["review_priority"],

                "status": "NOT_DETECTED",

                "message": (
                    "Skill was not detected "
                    "in available evidence. "
                    "Verify during manual review."
                ),
            })

        for skill in category[
            "unconfirmed_skills"
        ]:

            review_items.append({

                "skill": skill,

                "category":
                    category["category"],

                "priority":
                    category["review_priority"],

                "status": "UNCONFIRMED",

                "message": (
                    "Insufficient candidate "
                    "skill information."
                ),
            })

    priority_order = {
        "HIGH": 0,
        "MEDIUM": 1,
        "LOW": 2,
    }

    return sorted(

        review_items,

        key=lambda item: (
            priority_order[item["priority"]],
            item["skill"].casefold(),
        ),
    )


# ==========================================
# Complete Candidate Skill Gap Analysis
# ==========================================

def analyze_candidate_skill_gaps(
    candidate_data,
    job_requirements,
):

    candidate_skills = (
        normalize_skill_collection(
            candidate_data.get("skills")
        )
    )

    required_skills = (
        normalize_skill_collection(
            job_requirements.get(
                "required_skills"
            )
        )
    )

    optional_skills = (
        exclude_existing_skills(

            job_requirements.get(
                "optional_skills"
            ),

            required_skills,
        )
    )

    additional_skills = (
        exclude_existing_skills(

            job_requirements.get(
                "additional_description_skills"
            ),

            required_skills + optional_skills,
        )
    )

    required_result = analyze_skill_category(
        candidate_skills,
        required_skills,
        "REQUIRED",
    )

    optional_result = analyze_skill_category(
        candidate_skills,
        optional_skills,
        "OPTIONAL",
    )

    additional_result = analyze_skill_category(
        candidate_skills,
        additional_skills,
        "ADDITIONAL",
    )

    categories = [
        required_result,
        optional_result,
        additional_result,
    ]

    total_requirements = sum(

        category["total_skills"]

        for category in categories
    )

    total_matched = sum(

        category["matched_count"]

        for category in categories
    )

    total_not_detected = sum(

        category["not_detected_count"]

        for category in categories
    )

    total_unconfirmed = sum(

        category["unconfirmed_count"]

        for category in categories
    )

    all_job_skills = (
        required_skills
        + optional_skills
        + additional_skills
    )

    other_candidate_skills = (
        exclude_existing_skills(
            candidate_skills,
            all_job_skills,
        )
    )

    if not total_requirements:

        evaluation_status = (
            "NO_JOB_REQUIREMENTS"
        )

        overall_coverage = None

    elif not candidate_skills:

        evaluation_status = (
            "INSUFFICIENT_DATA"
        )

        overall_coverage = None

    else:

        evaluation_status = "EVALUATED"

        overall_coverage = (
            calculate_skill_coverage(
                total_matched,
                total_requirements,
            )
        )

    review_items = build_skill_review_items(
        categories
    )

    return {
        "candidate_id": candidate_data.get(
            "candidate_id"
        ),

        "job_id": job_requirements.get(
            "job_id"
        ),

        "analysis_version":
            SKILL_GAP_VERSION,

        "evaluation_status":
            evaluation_status,

        "summary": {

            "total_job_skills":
                total_requirements,

            "total_candidate_skills":
                len(candidate_skills),

            "total_matched_skills":
                total_matched,

            "total_not_detected_skills":
                total_not_detected,

            "total_unconfirmed_skills":
                total_unconfirmed,

            "overall_skill_coverage":
                overall_coverage,

            "required_skill_coverage":
                required_result["coverage"],

            "optional_skill_coverage":
                optional_result["coverage"],

            "additional_skill_coverage":
                additional_result["coverage"],
        },

        "required_skills":
            required_result,

        "optional_skills":
            optional_result,

        "additional_skills":
            additional_result,

        "other_candidate_skills":
            other_candidate_skills,

        "review_items":
            review_items,

        "manual_review_required": True,
    }
