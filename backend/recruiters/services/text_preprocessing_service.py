
import re
import unicodedata

from collections import Counter


# ==========================================
# Common English Stop Words
# ==========================================

STOP_WORDS = frozenset({
    "a", "an", "the", "and", "or", "but",
    "is", "am", "are", "was", "were",
    "be", "been", "being",
    "of", "to", "in", "on", "at",
    "for", "from", "with", "by",
    "as", "into", "about",
    "this", "that", "these", "those",
    "it", "its", "we", "our",
    "you", "your", "they", "their",
    "he", "she", "his", "her",
    "have", "has", "had",
    "do", "does", "did",
    "will", "would", "can", "could",
    "should", "may", "might",
    "looking", "seeking",
    "using", "use",
})


# ==========================================
# Technology Alias Normalization
# ==========================================

TECHNOLOGY_ALIASES = {
    "c++": "cplusplus",
    "c#": "csharp",
    ".net": "dotnet",
    "node.js": "nodejs",
    "node js": "nodejs",
    "react.js": "reactjs",
    "react js": "reactjs",
    "vue.js": "vuejs",
    "vue js": "vuejs",
    "next.js": "nextjs",
    "next js": "nextjs",
    "express.js": "expressjs",
    "express js": "expressjs",
    "spring boot": "springboot",
    "rest api": "restapi",
    "rest apis": "restapi",
    "machine learning": "machinelearning",
    "deep learning": "deeplearning",
    "power bi": "powerbi",
    "scikit-learn": "scikitlearn",
}


# ==========================================
# Normalize Technology Names
# ==========================================

def normalize_technology_names(text):

    aliases = sorted(
        TECHNOLOGY_ALIASES.items(),
        key=lambda item: len(item[0]),
        reverse=True,
    )

    for alias, replacement in aliases:

        pattern = (
            r"(?<![\w+#])"
            + re.escape(alias)
            + r"(?![\w+#])"
        )

        text = re.sub(
            pattern,
            replacement,
            text,
        )

    return text


# ==========================================
# Normalize Professional Text
# ==========================================

def normalize_text(text):

    if text is None:
        return ""

    if not isinstance(text, str):
        raise TypeError("Text must be a string.")

    if not text.strip():
        return ""

    # Normalize Unicode characters

    text = unicodedata.normalize(
        "NFKC",
        text,
    )

    # Convert to lowercase

    text = text.casefold()

    # Remove URLs

    text = re.sub(
        r"https?://\S+|www\.\S+",
        " ",
        text,
    )

    # Remove email addresses

    text = re.sub(
        r"\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b",
        " ",
        text,
    )

    # Normalize technology aliases

    text = normalize_technology_names(
        text
    )

    # Remove punctuation and symbols

    text = re.sub(
        r"[^\w\s]",
        " ",
        text,
    )

    # Remove underscores

    text = text.replace("_", " ")

    # Normalize whitespace

    text = re.sub(
        r"\s+",
        " ",
        text,
    )

    return text.strip()


# ==========================================
# Tokenization
# ==========================================

def tokenize_text(text):

    normalized_text = normalize_text(
        text
    )

    if not normalized_text:
        return []

    tokens = normalized_text.split()

    return [
        token
        for token in tokens
        if token not in STOP_WORDS
        and not token.isdigit()
    ]


# ==========================================
# Remove Duplicate Tokens
# ==========================================

def get_unique_tokens(text):

    return list(
        dict.fromkeys(
            tokenize_text(text)
        )
    )


# ==========================================
# Generate Term Frequencies
# ==========================================

def get_term_frequencies(text):

    tokens = tokenize_text(text)

    if not tokens:
        return {}

    token_counts = Counter(tokens)

    total_tokens = len(tokens)

    return {
        token: count / total_tokens
        for token, count in token_counts.items()
    }


# ==========================================
# Prepare Text for Matching
# ==========================================

def prepare_matching_text(text):

    tokens = tokenize_text(text)

    return " ".join(tokens)


# ==========================================
# Text Preprocessing Summary
# ==========================================

def get_preprocessing_summary(text):

    normalized_text = normalize_text(
        text
    )

    tokens = tokenize_text(text)

    unique_tokens = list(
        dict.fromkeys(tokens)
    )

    return {
        "normalized_text": normalized_text,
        "processed_text": " ".join(tokens),
        "tokens": tokens,
        "unique_tokens": unique_tokens,
        "total_tokens": len(tokens),
        "unique_token_count": len(unique_tokens),
        "term_frequencies": get_term_frequencies(
            text
        ),
    }
