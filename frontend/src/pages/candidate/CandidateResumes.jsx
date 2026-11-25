
import { useEffect, useRef, useState } from 'react'

import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  LoaderCircle,
  RefreshCw,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react'

import {
  uploadResume,
  getMyResumes,
  downloadResume,
  deleteResume,
  setPrimaryResume,
} from '@/services/resumeService'


// ==========================================
// Helpers
// ==========================================

function getErrorMessage(error) {
  const data = error?.response?.data

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (data && typeof data === 'object') {
    for (const value of Object.values(data)) {
      if (Array.isArray(value) && value.length > 0) {
        return String(value[0])
      }

      if (typeof value === 'string') {
        return value
      }
    }
  }

  return error?.message || 'Something went wrong.'
}


function formatDate(value) {
  if (!value) return 'Unknown date'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date'
  }

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}


function validateFile(file) {
  if (!file) {
    return 'Please select a PDF resume.'
  }

  if (!file.name.toLowerCase().endsWith('.pdf')) {
    return 'Only PDF files are allowed.'
  }

  if (file.size === 0) {
    return 'Resume file cannot be empty.'
  }

  if (file.size > 5 * 1024 * 1024) {
    return 'Resume file must not exceed 5 MB.'
  }

  return ''
}


// ==========================================
// Candidate Resume Management
// ==========================================

export default function CandidateResumes() {
  const fileInputRef = useRef(null)

  const [resumes, setResumes] = useState([])
  const [selectedFile, setSelectedFile] = useState(null)

  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [downloadingId, setDownloadingId] = useState(null)
  const [primaryId, setPrimaryId] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const busy =
    uploading ||
    deletingId !== null ||
    downloadingId !== null ||
    primaryId !== null


  // ==========================================
  // Load Candidate Resumes
  // ==========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadResumes() {
      try {
        const data = await getMyResumes({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setResumes(data)
        setError('')
      } catch (requestError) {
        if (controller.signal.aborted) return

        setError(getErrorMessage(requestError))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadResumes()

    return () => controller.abort()
  }, [reloadKey])


  // ==========================================
  // Select PDF File
  // ==========================================

  function handleFileChange(event) {
    const file = event.target.files?.[0] || null

    setSelectedFile(file)
    setError('')
    setSuccess('')
  }


  // ==========================================
  // Upload Resume
  // ==========================================

  async function handleUpload(event) {
    event.preventDefault()

    if (loading || busy) return

    const validationError = validateFile(selectedFile)

    if (validationError) {
      setError(validationError)
      setSuccess('')
      return
    }

    setUploading(true)
    setError('')
    setSuccess('')

    try {
      await uploadResume(selectedFile)

      setSelectedFile(null)

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }

      setSuccess('Resume uploaded successfully.')
      setLoading(true)
      setReloadKey((previous) => previous + 1)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setUploading(false)
    }
  }


  // ==========================================
  // Download Resume
  // ==========================================

  async function handleDownload(resume) {
    if (loading || busy) return

    setDownloadingId(resume.id)
    setError('')
    setSuccess('')

    try {
      const blob = await downloadResume(resume.id)

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')

      link.href = url
      link.download =
        resume.original_filename || 'resume.pdf'

      document.body.appendChild(link)
      link.click()
      link.remove()

      window.setTimeout(() => {
        URL.revokeObjectURL(url)
      }, 1000)

      setSuccess('Resume download started.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setDownloadingId(null)
    }
  }


  // ==========================================
  // Set Primary Resume
  // ==========================================

  async function handleSetPrimary(id) {
    if (loading || busy) return

    setPrimaryId(id)
    setError('')
    setSuccess('')

    try {
      await setPrimaryResume(id)

      setResumes((previous) =>
        previous
          .map((resume) => ({
            ...resume,
            is_primary: resume.id === id,
          }))
          .sort(
            (a, b) =>
              Number(b.is_primary) -
              Number(a.is_primary)
          )
      )

      setSuccess('Primary resume updated successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setPrimaryId(null)
    }
  }


  // ==========================================
  // Delete Resume
  // ==========================================

  async function handleDelete(resume) {
    if (loading || busy) return

    const confirmed = window.confirm(
      `Are you sure you want to delete "${resume.original_filename}"?`
    )

    if (!confirmed) return

    setDeletingId(resume.id)
    setError('')
    setSuccess('')

    try {
      await deleteResume(resume.id)

      setSuccess('Resume deleted successfully.')
      setLoading(true)
      setReloadKey((previous) => previous + 1)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setDeletingId(null)
    }
  }


  // ==========================================
  // Refresh Resumes
  // ==========================================

  function handleRefresh() {
    if (loading || busy) return

    setLoading(true)
    setError('')
    setSuccess('')
    setReloadKey((previous) => previous + 1)
  }


  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">

      {/* Page Heading */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Candidate Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            My Resumes
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Upload, download and manage your professional resumes.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || busy}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh
        </button>
      </div>

      {/* Alerts */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      {/* Upload Resume */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <UploadCloud size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Upload Resume
            </h2>

            <p className="text-sm text-slate-500">
              Upload a PDF resume (maximum 5 MB).
            </p>
          </div>
        </div>

        <form
          onSubmit={handleUpload}
          className="mt-6 space-y-5"
        >
          <div>
            <label
              htmlFor="candidate-resume-file"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Select Resume
            </label>

            <input
              ref={fileInputRef}
              id="candidate-resume-file"
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              disabled={busy}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-violet-50 file:px-4 file:py-2 file:font-semibold file:text-violet-700 disabled:opacity-50"
            />

            {selectedFile && (
              <p className="mt-2 break-all text-sm text-slate-500">
                Selected: {selectedFile.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || busy || !selectedFile}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {uploading ? (
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
            ) : (
              <UploadCloud size={17} />
            )}

            {uploading ? 'Uploading...' : 'Upload Resume'}
          </button>
        </form>
      </section>

      {/* Resume Records */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Uploaded Resumes
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage your saved resume files.
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-bold text-violet-700">
            {resumes.length} Resumes
          </span>
        </div>

        {loading ? (
          <div className="mt-8 flex items-center justify-center gap-3 py-12 text-slate-500">
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Loading resumes...
          </div>
        ) : resumes.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
            <FileText
              size={32}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              No resumes uploaded yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Upload your first PDF resume to get started.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {resumes.map((resume) => (
              <article
                key={resume.id}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-violet-200"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                    <FileText size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-all font-bold text-slate-900">
                      {resume.original_filename}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Uploaded: {formatDate(resume.uploaded_at)}
                    </p>

                    {resume.is_primary && (
                      <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                        <Star size={13} />
                        Primary Resume
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownload(resume)}
                    disabled={busy}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                  >
                    {downloadingId === resume.id ? (
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                    ) : (
                      <Download size={16} />
                    )}
                    Download
                  </button>

                  {!resume.is_primary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(resume.id)}
                      disabled={busy}
                      className="inline-flex items-center gap-2 rounded-lg border border-violet-200 px-3 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50"
                    >
                      {primaryId === resume.id ? (
                        <LoaderCircle
                          size={16}
                          className="animate-spin"
                        />
                      ) : (
                        <Star size={16} />
                      )}
                      Set Primary
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDelete(resume)}
                    disabled={busy}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    {deletingId === resume.id ? (
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                    ) : (
                      <Trash2 size={16} />
                    )}
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
