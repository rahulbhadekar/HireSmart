
import math

from collections import Counter

from .text_preprocessing_service import (
    prepare_matching_text,
)

from resumes.skill_normalizer import (
    normalize_skills,
)


# ==========================================
# Prepare Technical Tokens
# ==========================================

def tokenize_matching_text(text):

    if text is None:
        return []

    if not isinstance(text, str):
        raise TypeError(
            "Matching text must be a string."
        )

    processed_text = prepare_matching_text(
        text
    )

    return processed_text.split()


# ==========================================
# Calculate Term Frequency
# ==========================================

def calculate_term_frequency(tokens):

    if not tokens:
        return {}

    counts = Counter(tokens)

    total_tokens = len(tokens)

    return {
        term: count / total_tokens
        for term, count in counts.items()
    }


# ==========================================
# Calculate Inverse Document Frequency
# ==========================================

def calculate_inverse_document_frequency(
    documents,
):

    if not documents:
        return {}

    document_count = len(documents)

    document_frequencies = Counter()

    for document in documents:

        document_frequencies.update(
            set(document)
        )

    return {
        term: (
            math.log(
                (1 + document_count)
                / (1 + frequency)
            ) + 1
        )

        for term, frequency
        in document_frequencies.items()
    }


# ==========================================
# Build TF-IDF Vector
# ==========================================

def build_tfidf_vector(tokens, idf_values):

    term_frequencies = (
        calculate_term_frequency(tokens)
    )

    return {
        term: frequency * idf_values[term]

        for term, frequency
        in term_frequencies.items()

        if term in idf_values
    }


# ==========================================
# Calculate Vector Magnitude
# ==========================================

def calculate_vector_magnitude(vector):

    return math.sqrt(
        sum(
            value ** 2
            for value in vector.values()
        )
    )


# ==========================================
# Calculate Cosine Similarity
# ==========================================

def calculate_cosine_similarity(
    first_vector,
    second_vector,
):

    first_magnitude = (
        calculate_vector_magnitude(
            first_vector
        )
    )

    second_magnitude = (
        calculate_vector_magnitude(
            second_vector
        )
    )

    if (
        first_magnitude == 0
        or second_magnitude == 0
    ):

        return None

    common_terms = (
        first_vector.keys()
        & second_vector.keys()
    )

    dot_product = sum(

        first_vector[term]
        * second_vector[term]

        for term in common_terms
    )

    similarity = (
        dot_product
        / (
            first_magnitude
            * second_magnitude
        )
    )

    return max(
        0.0,
        min(similarity, 1.0),
    )


# ==========================================
# Compare Technical Text
# ==========================================

def compare_matching_text(
    candidate_text,
    job_text,
):

    candidate_tokens = (
        tokenize_matching_text(
            candidate_text
        )
    )

    job_tokens = tokenize_matching_text(
        job_text
    )

    candidate_terms = set(
        candidate_tokens
    )

    job_terms = set(job_tokens)

    shared_terms = sorted(
        candidate_terms & job_terms
    )

    missing_terms = sorted(
        job_terms - candidate_terms
    )

    similarity = None

    if not job_tokens:

        status = "NO_JOB_TEXT"

    elif not candidate_tokens:

        status = "INSUFFICIENT_CANDIDATE_DATA"

    else:

        # Use the same two-document corpus
        # for both TF-IDF vectors.

        documents = [
            candidate_tokens,
            job_tokens,
        ]

        idf_values = (
            calculate_inverse_document_frequency(
                documents
            )
        )

        candidate_vector = (
            build_tfidf_vector(
                candidate_tokens,
                idf_values,
            )
        )

        job_vector = build_tfidf_vector(
            job_tokens,
            idf_values,
        )

        similarity = (
            calculate_cosine_similarity(
                candidate_vector,
                job_vector,
            )
        )

        status = (
            "EVALUATED"
            if similarity is not None
            else "INSUFFICIENT_DATA"
        )

    return {
        "similarity": (
            round(similarity, 6)
            if similarity is not None
            else None
        ),

        "text_similarity_score": (
            round(similarity * 100, 2)
            if similarity is not None
            else None
        ),

        "evaluation_status": status,

        "shared_terms": shared_terms,

        "missing_job_terms": (
            missing_terms
            if candidate_tokens
            else None
        ),

        "candidate_term_count": len(
            candidate_terms
        ),

        "job_term_count": len(
            job_terms
        ),

        "shared_term_count": len(
            shared_terms
        ),

        "data_availability": {

            "has_candidate_text": bool(
                candidate_tokens
            ),

            "has_job_text": bool(
                job_tokens
            ),
        },
    }


# ==========================================
# Candidate Technical Similarity
# ==========================================

def match_candidate_text(
    candidate_data,
    job_requirements,
):

    # Use normalized technical skills only.
    # Do not use names, contact details,
    # education institutions or raw resumes.

    candidate_skills = normalize_skills(
        candidate_data.get("skills") or []
    )

    job_skills = normalize_skills(

        (job_requirements.get(
            "required_skills"
        ) or [])

        + (job_requirements.get(
            "optional_skills"
        ) or [])

        + (job_requirements.get(
            "additional_description_skills"
        ) or [])
    )

    candidate_text = " ".join(
        candidate_skills
    )

    job_text = " ".join(
        job_skills
    )

    result = compare_matching_text(
        candidate_text,
        job_text,
    )

    return {
        "candidate_id": candidate_data.get(
            "candidate_id"
        ),

        "job_id": job_requirements.get(
            "job_id"
        ),

        "algorithm": "TF_IDF_COSINE",

        "algorithm_version": "1.0",

        **result,
    }
