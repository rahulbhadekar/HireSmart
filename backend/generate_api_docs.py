import os

from pathlib import Path

import django


os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE",
    "config.settings"
)

django.setup()


from django.urls import (
    get_resolver,
    URLPattern,
    URLResolver,
)


def collect_api_routes(patterns, prefix=""):

    routes = []

    for pattern in patterns:

        current_path = prefix + str(
            pattern.pattern
        )

        if isinstance(pattern, URLResolver):

            routes.extend(
                collect_api_routes(
                    pattern.url_patterns,
                    current_path
                )
            )

        elif isinstance(pattern, URLPattern):

            if not current_path.startswith("api/"):
                continue

            callback = pattern.callback

            view_class = (
                getattr(callback, "cls", None)
                or getattr(
                    callback,
                    "view_class",
                    None
                )
            )

            methods = []

            actions = getattr(
                callback,
                "actions",
                None
            )

            if actions:

                methods = [
                    method.upper()

                    for method in actions

                    if method not in (
                        "head", "options"
                    )
                ]

            elif view_class:

                methods = [

                    method.upper()

                    for method in getattr(
                        view_class,
                        "http_method_names",
                        []
                    )

                    if method not in (
                        "head",
                        "options",
                        "trace",
                    )

                    and hasattr(
                        view_class,
                        method
                    )
                ]

            routes.append({

                "endpoint":
                    "/" + current_path,

                "methods":
                    ", ".join(methods)
                    or "UNKNOWN",

                "name":
                    pattern.name or "Unnamed",

                "view":
                    (
                        view_class.__name__
                        if view_class
                        else getattr(
                            callback,
                            "__name__",
                            "Unknown"
                        )
                    ),
            })

    return routes


def generate_documentation():

    routes = collect_api_routes(
        get_resolver().url_patterns
    )

    routes.sort(
        key=lambda item: item["endpoint"]
    )

    base_dir = Path(__file__).resolve().parent

    docs_directory = base_dir / "docs"

    docs_directory.mkdir(exist_ok=True)

    output_file = (
        docs_directory / "API_REFERENCE.md"
    )

    lines = [

        "# HireSmart Backend API Reference",

        "",

        "Base URL: http://127.0.0.1:8000",

        "",

        "Authentication: JWT Bearer Token "
        "for protected endpoints.",

        "",

        f"Total API Routes: {len(routes)}",

        "",

        "| Method | Endpoint | URL Name | View |",

        "|---|---|---|---|",
    ]

    for route in routes:

        lines.append(

            f'| {route["methods"]} '

            f'| `{route["endpoint"]}` '

            f'| {route["name"]} '

            f'| {route["view"]} |'
        )

    output_file.write_text(
        "\n".join(lines),
        encoding="utf-8"
    )

    print("=" * 50)

    print("HireSmart API Documentation Generated")

    print("=" * 50)

    print("Total API routes:", len(routes))

    print("Documentation:", output_file)

    print("=" * 50)


if __name__ == "__main__":

    generate_documentation()