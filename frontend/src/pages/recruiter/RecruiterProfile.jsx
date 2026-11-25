
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react'

import {
  getRecruiterProfile,
  updateRecruiterProfile,
} from '@/services/recruiterProfileService'

import ProfileHeader from '@/components/recruiter/profile/ProfileHeader'
import PersonalInformation from '@/components/recruiter/profile/PersonalInformation'
import ProfessionalInformation from '@/components/recruiter/profile/ProfessionalInformation'
import CompanyInformation from '@/components/recruiter/profile/CompanyInformation'
import VerificationStatus from '@/components/recruiter/profile/VerificationStatus'
import ProfileEditModal from '@/components/recruiter/profile/ProfileEditModal'
import ProfileSkeleton from '@/components/recruiter/profile/ProfileSkeleton'
import ProfileError from '@/components/recruiter/profile/ProfileError'

import '@/components/recruiter/profile/recruiterProfile.css'


// ==========================================
// API Error Handling
// ==========================================

function getErrorMessage(error) {

  const status = error?.response?.status

  if (status === 401) {

    return 'Your session has expired. Please sign in again.'

  }

  if (status === 403) {

    return 'You do not have permission to access this recruiter profile.'

  }

  if (status === 404) {

    return 'Your recruiter profile could not be found.'

  }

  if (status === 429) {

    return 'Too many requests. Please try again later.'

  }

  if (status >= 500) {

    return 'The server is temporarily unavailable. Please try again.'

  }

  if (!error?.response && error?.request) {

    return 'Unable to connect to the server. Please check your connection.'

  }

  return 'Something went wrong. Please try again.'

}


// ==========================================
// Extract Server Validation Errors
// ==========================================

function getValidationErrors(error) {

  const data = error?.response?.data

  if (
    error?.response?.status !== 400 ||
    !data ||
    typeof data !== 'object'
  ) {

    return {}

  }

  const errors = {}

  const allowedFields = [
    'first_name',
    'last_name',
    'designation',
  ]

  for (const field of allowedFields) {

    if (data[field]) {

      errors[field] = Array.isArray(data[field])
        ? data[field].join(' ')
        : String(data[field])

    }

  }

  return errors

}


// ==========================================
// Check Cancelled API Request
// ==========================================

function isCancelled(error) {

  return (
    error?.code === 'ERR_CANCELED' ||
    error?.name === 'CanceledError' ||
    error?.name === 'AbortError'
  )

}


// ==========================================
// Main Recruiter Profile Page
// ==========================================

export default function RecruiterProfile() {

  const [profile, setProfile] = useState(null)

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState('')

  const [refreshKey, setRefreshKey] = useState(0)

  const [isEditing, setIsEditing] = useState(false)

  const [isSaving, setIsSaving] = useState(false)

  const [saveError, setSaveError] = useState('')

  const [serverErrors, setServerErrors] = useState({})

  const [successMessage, setSuccessMessage] = useState('')

  const [lastUpdated, setLastUpdated] = useState(null)

  const saveControllerRef = useRef(null)


  // ========================================
  // Fetch Recruiter Profile
  // ========================================

  useEffect(() => {

    const controller = new AbortController()

    async function loadProfile() {

      try {

        const data = await getRecruiterProfile({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setProfile(data)

        setError('')

        setLastUpdated(new Date())

      } catch (requestError) {

        if (
          controller.signal.aborted ||
          isCancelled(requestError)
        ) return

        const status = requestError?.response?.status

        if ([401, 403, 404].includes(status)) {

          setProfile(null)

          setLastUpdated(null)

        }

        setError(getErrorMessage(requestError))

      } finally {

        if (!controller.signal.aborted) {

          setLoading(false)

        }

      }

    }

    loadProfile()

    return () => controller.abort()

  }, [refreshKey])


  // ========================================
  // Cancel Save Request on Unmount
  // ========================================

  useEffect(() => {

    return () => {

      saveControllerRef.current?.abort()

    }

  }, [])


  // ========================================
  // Automatically Hide Success Message
  // ========================================

  useEffect(() => {

    if (!successMessage) return

    const timer = setTimeout(() => {

      setSuccessMessage('')

    }, 5000)

    return () => clearTimeout(timer)

  }, [successMessage])


  // ========================================
  // Refresh Profile
  // ========================================

  function handleRefresh() {

    if (loading || isSaving || isEditing) return

    setLoading(true)

    setError('')

    setSuccessMessage('')

    setRefreshKey(previous => previous + 1)

  }


  // ========================================
  // Open Profile Editor
  // ========================================

  function handleOpenEdit() {

    if (!profile || loading || isSaving) return

    setSaveError('')

    setServerErrors({})

    setSuccessMessage('')

    setIsEditing(true)

  }


  // ========================================
  // Close Profile Editor
  // ========================================

  function handleCloseEdit() {

    if (isSaving) return

    setIsEditing(false)

    setSaveError('')

    setServerErrors({})

  }


  // ========================================
  // Save Recruiter Profile
  // ========================================

  async function handleSaveProfile(payload) {

    if (isSaving || saveControllerRef.current) return

    const controller = new AbortController()

    saveControllerRef.current = controller

    setIsSaving(true)

    setSaveError('')

    setServerErrors({})

    try {

      const updatedProfile =
        await updateRecruiterProfile(
          payload,
          {
            signal: controller.signal,
          }
        )

      if (controller.signal.aborted) return

      setProfile(updatedProfile)

      setLastUpdated(new Date())

      setError('')

      setIsEditing(false)

      setSuccessMessage(
        'Your recruiter profile has been updated successfully.'
      )

    } catch (requestError) {

      if (
        controller.signal.aborted ||
        isCancelled(requestError)
      ) return

      const status = requestError?.response?.status

      if ([401, 403, 404].includes(status)) {

        setProfile(null)

        setLastUpdated(null)

        setIsEditing(false)

        setError(getErrorMessage(requestError))

        return

      }

      const validationErrors =
        getValidationErrors(requestError)

      setServerErrors(validationErrors)

      if (Object.keys(validationErrors).length > 0) {

        setSaveError(
          'Please correct the highlighted fields.'
        )

      } else {

        setSaveError(
          getErrorMessage(requestError)
        )

      }

    } finally {

      if (saveControllerRef.current === controller) {

        saveControllerRef.current = null

      }

      if (!controller.signal.aborted) {

        setIsSaving(false)

      }

    }

  }


  // ========================================
  // Render Main Page
  // ========================================

  return (

    <main className="recruiter-profile-page">

      {/* Page Heading */}

      <div className="
        mb-6 flex flex-wrap items-center
        justify-between gap-4
      ">

        <div>

          <h1 className="
            text-2xl font-bold tracking-tight
            text-slate-900 sm:text-3xl
          ">

            Professional Profile

          </h1>

          <p className="mt-2 text-sm text-slate-500">

            Manage your recruiter identity,
            professional details and company information.

          </p>

        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || isSaving || isEditing}
          className="
            inline-flex items-center gap-2
            rounded-xl border border-slate-200
            bg-white px-4 py-2.5
            text-sm font-semibold text-slate-700
            shadow-sm transition-colors
            hover:bg-slate-50
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >

          <RefreshCw
            size={16}
            className={loading ? 'animate-spin' : ''}
          />

          {loading ? 'Refreshing...' : 'Refresh'}

        </button>

      </div>


      {/* Success Notification */}

      {successMessage && (

        <div
          role="status"
          className="
            recruiter-profile-notice
            mb-6 flex items-start gap-3
            rounded-xl border border-emerald-200
            bg-emerald-50 p-4
            text-sm text-emerald-700
          "
        >

          <CheckCircle2
            size={20}
            className="shrink-0"
          />

          <p className="flex-1">

            {successMessage}

          </p>

          <button
            type="button"
            onClick={() => setSuccessMessage('')}
            aria-label="Dismiss success message"
          >

            <X size={18} />

          </button>

        </div>

      )}


      {/* Refresh Error */}

      {error && profile && (

        <div
          role="alert"
          className="
            mb-6 flex items-start gap-3
            rounded-xl border border-amber-200
            bg-amber-50 p-4
            text-sm text-amber-700
          "
        >

          <AlertCircle
            size={20}
            className="shrink-0"
          />

          <div className="flex-1">

            <p>{error}</p>

            <p className="mt-1 text-xs">

              Showing previously loaded profile data.

            </p>

          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading || isSaving || isEditing}
            className="font-semibold underline"
          >

            Retry

          </button>

        </div>

      )}


      {/* Initial Loading State */}

      {loading && !profile && (

        <ProfileSkeleton />

      )}


      {/* Full Error State */}

      {!loading && !profile && (

        <ProfileError
          message={error}
          onRetry={handleRefresh}
        />

      )}


      {/* Recruiter Profile Content */}

      {profile && (

        <div className="recruiter-profile-content">

          <ProfileHeader
            profile={profile}
            onEdit={handleOpenEdit}
            isSaving={isSaving || loading}
          />

          <div className="recruiter-profile-grid">

            {/* Main Information Column */}

            <div className="recruiter-profile-main">

              <PersonalInformation
                profile={profile}
              />

              <CompanyInformation
                profile={profile}
              />

            </div>


            {/* Professional Information Column */}

            <div className="recruiter-profile-sidebar">

              <ProfessionalInformation
                profile={profile}
                onEdit={handleOpenEdit}
                isSaving={isSaving || loading}
              />

              <VerificationStatus
                profile={profile}
              />

            </div>

          </div>


          {/* Last Updated Information */}

          {lastUpdated && (

            <p className="
              text-right text-xs text-slate-400
            ">

              Last synced: {
                lastUpdated.toLocaleString('en-IN')
              }

            </p>

          )}

        </div>

      )}


      {/* Profile Edit Modal */}

      {isEditing && profile && (

        <ProfileEditModal
          profile={profile}
          onClose={handleCloseEdit}
          onSave={handleSaveProfile}
          isSaving={isSaving}
          serverErrors={serverErrors}
          error={saveError}
        />

      )}

    </main>

  )

}
