import pymupdf

from .storage import download_resume


def extract_pdf_text(file_data):

    if not file_data:
        raise ValueError("PDF file is empty.")

    pages = []

    with pymupdf.open(
        stream=file_data,
        filetype="pdf"
    ) as document:

        if document.needs_pass:
            raise ValueError("Password-protected PDF is not supported.")

        for page in document:

            page_text = page.get_text(
                "text",
                sort=True
            )

            pages.append(page_text)

    extracted_text = "\n".join(pages).strip()

    if not extracted_text:
        raise ValueError("No readable text found in PDF.")

    return extracted_text


def extract_resume_text(storage_path):

    file_data = download_resume(storage_path)

    return extract_pdf_text(file_data)