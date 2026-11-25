LEARNING_RESOURCES = {

    "PostgreSQL": {
        "category": "Database",
        "resource_url":
            "https://www.postgresql.org/docs/current/tutorial.html",
        "learning_path": [
            "Learn PostgreSQL fundamentals",
            "Practice SQL queries and joins",
            "Understand indexes and transactions",
            "Build a database-driven project",
        ],
    },

    "Java": {
        "category": "Programming Language",
        "resource_url": "https://dev.java/learn/",
        "learning_path": [
            "Learn Java fundamentals",
            "Understand OOP concepts",
            "Practice collections and exceptions",
            "Build a Java project",
        ],
    },

    "Python": {
        "category": "Programming Language",
        "resource_url":
            "https://docs.python.org/3/tutorial/",
        "learning_path": [
            "Learn Python fundamentals",
            "Practice data structures",
            "Understand functions and OOP",
            "Build a Python project",
        ],
    },

    "Django": {
        "category": "Backend Development",
        "resource_url":
            "https://docs.djangoproject.com/en/stable/intro/tutorial01/",
        "learning_path": [
            "Understand Django architecture",
            "Learn models and ORM",
            "Understand views and authentication",
            "Build a Django application",
        ],
    },

    "Spring Boot": {
        "category": "Backend Development",
        "resource_url": "https://spring.io/guides",
        "learning_path": [
            "Learn Spring fundamentals",
            "Understand dependency injection",
            "Build REST APIs",
            "Implement database integration",
        ],
    },

    "React.js": {
        "category": "Frontend Development",
        "resource_url": "https://react.dev/learn",
        "learning_path": [
            "Learn React components",
            "Understand props and state",
            "Practice React hooks",
            "Build a frontend application",
        ],
    },

    "JavaScript": {
        "category": "Programming Language",
        "resource_url":
            "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
        "learning_path": [
            "Learn JavaScript fundamentals",
            "Understand functions and arrays",
            "Learn asynchronous programming",
            "Build interactive applications",
        ],
    },

    "MySQL": {
        "category": "Database",
        "resource_url": "https://dev.mysql.com/doc/",
        "learning_path": [
            "Learn database fundamentals",
            "Practice CRUD operations",
            "Understand joins and indexes",
            "Build a relational database project",
        ],
    },

    "Docker": {
        "category": "DevOps",
        "resource_url": "https://docs.docker.com/get-started/",
        "learning_path": [
            "Understand containers and images",
            "Learn Dockerfile fundamentals",
            "Practice Docker Compose",
            "Containerize an application",
        ],
    },

    "Git": {
        "category": "Version Control",
        "resource_url": "https://git-scm.com/book/en/v2",
        "learning_path": [
            "Learn Git fundamentals",
            "Practice commits and branches",
            "Understand merging and conflicts",
            "Use Git in a collaborative project",
        ],
    },

    "Machine Learning": {
        "category": "Artificial Intelligence",
        "resource_url": "https://scikit-learn.org/stable/tutorial/",
        "learning_path": [
            "Learn machine learning fundamentals",
            "Understand supervised learning",
            "Practice model evaluation",
            "Build a machine learning project",
        ],
    },

    "SQL": {
        "category": "Database",
        "resource_url": "https://www.sqltutorial.org/",
        "learning_path": [
            "Learn SELECT and filtering",
            "Practice joins and subqueries",
            "Understand aggregate functions",
            "Solve SQL practice problems",
        ],
    },

}


def get_learning_resource(skill):

    if skill in LEARNING_RESOURCES:

        return LEARNING_RESOURCES[skill]

    return {
        "category": "General",
        "resource_url": None,
        "learning_path": [
            f"Learn {skill} fundamentals",
            f"Practice important {skill} concepts",
            f"Build a practical project using {skill}",
            f"Prepare {skill} interview questions",
        ],
    }