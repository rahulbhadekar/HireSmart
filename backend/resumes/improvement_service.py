import re

from .section_parser import parse_resume_sections
from .skill_normalizer import normalize_skills


ACTION_VERBS = [
    "developed",
    "designed",
    "implemented",
    "created",
    "built",
    "improved",
    "optimized",
    "managed",
    "integrated",
    "automated",
    "tested",
    "deployed",
    "led",
    "analyzed",
    "achieved",
    "reduced",
    "increased",
    "maintained",
    "collaborated",
    "delivered",
]


SECTION_CHECKS = [

    {
        "name": "Professional Summary",
        "keys": [
            "summary",
            "professional_summary",
            "objective",
            "career_objective",
            "profile",
        ],
        "weight": 10,
        "priority": "MEDIUM",
        "suggestion": (
            "Add a concise professional summary "
            "highlighting your skills and career goals."
        ),
    },

    {
        "name": "Technical Skills",
        "keys": [
            "skills",
            "technical_skills",
        ],
        "weight": 20,
        "priority": "HIGH",
        "suggestion": (
            "Add a dedicated technical skills "
            "section with your genuine skills."
        ),
    },

    {
        "name": "Education",
        "keys": ["education"],
        "weight": 15,
        "priority": "HIGH",
        "suggestion": (
            "Include your educational qualifications, "
            "institution and graduation details."
        ),
    },

    {
        "name": "Projects",
        "keys": [
            "projects",
            "academic_projects",
            "personal_projects",
        ],
        "weight": 15,
        "priority": "HIGH",
        "suggestion": (
            "Include relevant projects with technologies, "
            "responsibilities and outcomes."
        ),
    },

    {
        "name": "Experience",
        "keys": [
            "experience",
            "work_experience",
            "professional_experience",
            "internship",
            "internships",
        ],
        "weight": 10,
        "priority": "MEDIUM",
        "suggestion": (
            "Include relevant experience or internships "
            "if available. Freshers can highlight "
            "practical projects and training instead."
        ),
    },

]


def get_quality_category(score):

    if score >= 90:
        return "EXCELLENT"

    if score >= 75:
        return "STRONG"

    if score >= 50:
        return "AVERAGE"

    return "NEEDS_IMPROVEMENT"


def normalize_section_name(name):

    return re.sub(
        r"[\s-]+",
        "_",
        name.strip().casefold()
    )


def generate_improvement_suggestions(analysis):

    text = analysis.extracted_text or ""

    if not text.strip():

        raise ValueError(
            "No extracted resume text available."
        )

    sections = parse_resume_sections(text)

    normalized_sections = {

        normalize_section_name(name): content

        for name, content in sections.items()
    }

    strengths = []

    suggestions = []

    section_results = []

    quality_score = 0

    # Check important resume sections

    for section in SECTION_CHECKS:

        available = any(

            normalized_sections.get(
                key, ""
            ).strip()

            for key in section["keys"]
        )

        section_results.append({

            "section": section["name"],

            "available": available,

            "weight": section["weight"],
        })

        if available:

            quality_score += section["weight"]

            strengths.append(
                f'{section["name"]} section detected.'
            )

        else:

            suggestions.append({

                "category": "RESUME_STRUCTURE",

                "priority": section["priority"],

                "title": (
                    f'Improve {section["name"]}'
                ),

                "suggestion":
                    section["suggestion"],
            })

    # Check resume content length

    word_count = len(text.split())

    if 150 <= word_count <= 1000:

        quality_score += 10

        strengths.append(
            "Resume content length is within "
            "the suggested range."
        )

    else:

        suggestions.append({

            "category": "CONTENT_LENGTH",

            "priority": "MEDIUM",

            "title": "Review resume length",

            "suggestion": (
                "Keep your resume concise while "
                "including sufficient relevant details."
            ),
        })

    # Focus on experience and projects for writing checks

    achievement_section_keys = [
        "projects",
        "academic_projects",
        "personal_projects",
        "experience",
        "work_experience",
        "professional_experience",
        "internship",
        "internships",
    ]

    achievement_text = "\n".join(

        normalized_sections.get(key, "")

        for key in achievement_section_keys
    )

    # Detect professional action verbs

    detected_action_verbs = [

        verb

        for verb in ACTION_VERBS

        if re.search(
            rf"\b{re.escape(verb)}\b",
            achievement_text,
            flags=re.IGNORECASE
        )
    ]

    if len(detected_action_verbs) >= 3:

        quality_score += 10

        strengths.append(
            "Multiple professional action "
            "verbs detected."
        )

    else:

        suggestions.append({

            "category": "WRITING_STYLE",

            "priority": "MEDIUM",

            "title": "Use stronger action verbs",

            "suggestion": (
                "Use action verbs such as developed, "
                "implemented, designed and optimized "
                "to describe genuine responsibilities."
            ),
        })

    # Detect possible quantified achievements

    achievement_pattern = (
        r"\b\d+(?:\.\d+)?\s*"
        r"(?:%|percent\b|users?\b|"
        r"clients?\b|requests?\b|"
        r"products?\b|records?\b|"
        r"hours?\b|minutes?\b|"
        r"seconds?\b|projects?\b)"
    )

    quantified_achievements = re.findall(
        achievement_pattern,
        achievement_text,
        flags=re.IGNORECASE
    )

    if quantified_achievements:

        quality_score += 10

        strengths.append(
            "Possible measurable achievements "
            "detected."
        )

    else:

        suggestions.append({

            "category": "ACHIEVEMENTS",

            "priority": "MEDIUM",

            "title": "Highlight measurable results",

            "suggestion": (
                "Include genuine measurable results "
                "such as performance improvements, "
                "users served or records processed. "
                "Do not invent numbers."
            ),
        })

    # Include job-specific missing skills

    missing_skills = normalize_skills(
        analysis.missing_skills
    )

    if missing_skills:

        suggestions.append({

            "category": "JOB_SKILL_GAP",

            "priority": "HIGH",

            "title": "Improve job-specific skill coverage",

            "suggestion": (
                "The following skills were not detected "
                "for the analyzed job: "
                + ", ".join(missing_skills)
                + ". Highlight them only if you "
                  "genuinely possess these skills."
            ),
        })

    # Sort suggestions by priority

    priority_order = {
        "HIGH": 0,
        "MEDIUM": 1,
        "LOW": 2,
    }

    suggestions.sort(

        key=lambda item:
            priority_order[item["priority"]]
    )

    extracted_skills = normalize_skills(
        analysis.extracted_skills
    )

    return {

        "resume_id": analysis.resume_id,

        "analysis_id": analysis.id,

        "job_id": analysis.job_id,

        "resume_quality_score": quality_score,

        "quality_category":
            get_quality_category(quality_score),

        "job_match_score": analysis.match_score,

        "statistics": {

            "word_count": word_count,

            "detected_sections": list(
                sections.keys()
            ),

            "extracted_skill_count":
                len(extracted_skills),

            "missing_skill_count":
                len(missing_skills),

            "action_verb_count":
                len(detected_action_verbs),

            "quantified_achievement_count":
                len(quantified_achievements),
        },

        "section_checks": section_results,

        "detected_action_verbs":
            detected_action_verbs,

        "strengths": strengths,

        "total_suggestions":
            len(suggestions),

        "suggestions": suggestions,
    }