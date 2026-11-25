from .text_processor import clean_resume_text


SECTION_HEADINGS = {
    "summary": [
        "summary",
        "profile summary",
        "professional summary",
        "career objective",
        "objective",
        "about me",
        "profile"
    ],
    "education": [
        "education",
        "educational qualifications",
        "academic background",
        "academic qualifications"
    ],
    "skills": [
        "skills",
        "technical skills",
        "core skills",
        "key skills",
        "technical expertise",
        "technologies"
    ],
    "projects": [
        "projects",
        "personal projects",
        "academic projects",
        "technical projects",
        "major projects"
    ],
    "experience": [
        "experience",
        "work experience",
        "professional experience",
        "employment history",
        "internship",
        "internships",
        "internship experience"
    ],
    "certifications": [
        "certifications",
        "certificates",
        "courses",
        "training",
        "certifications and courses"
    ],
    "achievements": [
        "achievements",
        "awards",
        "honors",
        "awards and achievements"
    ],
    "languages": [
        "languages",
        "languages known"
    ],
    "interests": [
        "interests",
        "hobbies",
        "hobbies and interests"
    ],
    "personal_information": [
        "personal information",
        "personal details",
        "contact information",
        "contact"
    ]
}


HEADING_LOOKUP = {
    heading: section
    for section, headings in SECTION_HEADINGS.items()
    for heading in headings
}


def identify_section(line):

    normalized_line = line.strip().casefold()
    normalized_line = normalized_line.rstrip(":").strip()

    return HEADING_LOOKUP.get(normalized_line)


def parse_resume_sections(text):

    text = clean_resume_text(text)

    sections = {
        "personal_information": []
    }

    current_section = "personal_information"

    for line in text.splitlines():

        detected_section = identify_section(line)

        if detected_section:
            current_section = detected_section
            sections.setdefault(current_section, [])
            continue

        sections[current_section].append(line)

    return {
        section: "\n".join(lines).strip()
        for section, lines in sections.items()
        if "\n".join(lines).strip()
    }