from .skill_dictionary import SKILL_DICTIONARY


def create_skill_key(skill_name):

    return " ".join(
        skill_name.strip().casefold().split()
    )


def build_skill_alias_lookup():

    alias_lookup = {}

    for canonical_name, aliases in SKILL_DICTIONARY.items():

        alias_lookup[
            create_skill_key(canonical_name)
        ] = canonical_name

        for alias in aliases:

            alias_lookup[
                create_skill_key(alias)
            ] = canonical_name

    return alias_lookup


SKILL_ALIAS_LOOKUP = build_skill_alias_lookup()


def normalize_skill(skill_name):

    if not isinstance(skill_name, str):

        raise TypeError("Skill name must be a string.")

    cleaned_name = " ".join(
        skill_name.strip().split()
    )

    if not cleaned_name:

        return ""

    skill_key = create_skill_key(cleaned_name)

    return SKILL_ALIAS_LOOKUP.get(
        skill_key,
        cleaned_name
    )


def normalize_skills(skills):

    normalized_skills = {}

    for skill in skills:

        normalized_name = normalize_skill(skill)

        if normalized_name:

            skill_key = create_skill_key(
                normalized_name
            )

            normalized_skills.setdefault(
                skill_key,
                normalized_name
            )

    return sorted(
        normalized_skills.values(),
        key=str.casefold
    )