from uuid import uuid4

from django.conf import settings

from .supabase_client import get_supabase_client


def upload_resume(file, candidate_id):

    client = get_supabase_client()

    file_path = f"candidate_{candidate_id}/{uuid4().hex}.pdf"

    file.seek(0)

    file_data = file.read()

    file.seek(0)

    client.storage.from_(settings.SUPABASE_BUCKET).upload(
        path=file_path,
        file=file_data,
        file_options={
            "content-type": "application/pdf",
            "upsert": "false"
        }
    )

    return file_path


def download_resume(storage_path):

    client = get_supabase_client()

    file_data = client.storage.from_(
        settings.SUPABASE_BUCKET
    ).download(storage_path)

    return file_data


def delete_resume(storage_path):

    client = get_supabase_client()

    return client.storage.from_(
        settings.SUPABASE_BUCKET
    ).remove([storage_path])