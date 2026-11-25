
from django.db import transaction

from .models import ResumeAnalysis
from .text_processor import process_resume_text
from .section_parser import parse_resume_sections
from .skill_extractor import extract_skills

from .notification_service import (
    send_resume_analysis_notifications,
)


# ==========================================
# Resume Analysis
# ==========================================

def analyze_resume(resume):

    # Extract and clean resume text
    cleaned_text = process_resume_text(
        resume.storage_path
    )

    # Identify resume sections
    sections = parse_resume_sections(cleaned_text)

    # Exclude personal information from skill extraction
    analysis_text = "\n".join(
        content
        for name, content in sections.items()
        if name != "personal_information"
    )

    # Extract technical skills
    extracted_skills = (
        extract_skills(analysis_text)
        if analysis_text.strip()
        else []
    )

    # Prepare analysis result
    result = {
        "resume_id": resume.id,
        "original_filename": resume.original_filename,
        "extracted_text": cleaned_text,
        "sections": sections,
        "extracted_skills": extracted_skills,
        "skill_count": len(extracted_skills),
        "character_count": len(cleaned_text),
        "word_count": len(cleaned_text.split()),
        "section_count": len(sections),
        "detected_sections": list(sections.keys()),
    }

    return result


# ==========================================
# Save Resume Analysis
# ==========================================

def save_resume_analysis(resume):

    # Analyze resume content
    result = analyze_resume(resume)

    with transaction.atomic():

        # Save analysis in PostgreSQL
        analysis = ResumeAnalysis.objects.create(
            resume=resume,
            extracted_text=result["extracted_text"],
            extracted_skills=result["extracted_skills"],
        )

        # Generate automatic notifications
        send_resume_analysis_notifications(
            analysis
        )

    return analysis
