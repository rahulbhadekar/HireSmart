import re

from .skill_dictionary import SKILL_DICTIONARY
from .text_processor import clean_resume_text


def build_skill_patterns():

    patterns = []

    for skill_name, aliases in SKILL_DICTIONARY.items():

        for alias in aliases:

            escaped_alias = re.escape(alias)

            # Allow whitespace and line breaks
            escaped_alias = escaped_alias.replace(
                r"\ ", r"\s+"
            )

            # Prevent partial word matches
            pattern = (
                r"(?<![\w+#])"
                + escaped_alias
                + r"(?![\w+#])"
            )

            compiled_pattern = re.compile(
                pattern,
                re.IGNORECASE
            )

            patterns.append(
                (skill_name, compiled_pattern)
            )

    return patterns


SKILL_PATTERNS = build_skill_patterns()


def extract_skills(text):

    cleaned_text = clean_resume_text(text)

    detected_skills = set()

    matches = []

    for skill_name, pattern in SKILL_PATTERNS:

        for match in pattern.finditer(cleaned_text):

            matches.append((
                match.start(),
                match.end(),
                skill_name
            ))

    # Prefer longer matches for overlapping skills
    matches.sort(
        key=lambda item: (
            -(item[1] - item[0]),
            item[0]
        )
    )

    accepted_ranges = []

    for start, end, skill_name in matches:

        overlapping = any(
            start < existing_end
            and end > existing_start
            for existing_start, existing_end
            in accepted_ranges
        )

        if overlapping:
            continue

        detected_skills.add(skill_name)

        accepted_ranges.append((start, end))

    return sorted(
        detected_skills,
        key=str.casefold
    )