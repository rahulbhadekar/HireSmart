import re
import unicodedata

from .pdf_service import extract_resume_text


def clean_resume_text(text):

    if not isinstance(text, str):
        raise TypeError("Resume text must be a string.")

    if not text.strip():
        raise ValueError("Resume text is empty.")

    # Normalize Unicode characters
    text = unicodedata.normalize("NFKC", text)

    # Normalize line endings
    text = text.replace("\r\n", "\n")
    text = text.replace("\r", "\n")

    # Remove unwanted control characters
    text = re.sub(
        r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]",
        "",
        text
    )

    # Replace multiple spaces and tabs
    text = re.sub(r"[ \t]+", " ", text)

    # Remove extra spaces from each line
    lines = [
        line.strip()
        for line in text.split("\n")
    ]

    text = "\n".join(lines)

    # Remove unnecessary blank lines
    text = re.sub(r"\n{3,}", "\n\n", text)

    text = text.strip()

    if not text:
        raise ValueError("No usable resume text found.")

    return text


def process_resume_text(storage_path):

    raw_text = extract_resume_text(storage_path)

    cleaned_text = clean_resume_text(raw_text)

    return cleaned_text