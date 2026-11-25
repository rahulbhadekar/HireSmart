import { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react'

import { getCandidateProfile } from '@/services/candidateService'
import EditProfileModal from '@/components/candidate/profile/EditProfileModal'
import ProfileHeader from '@/components/candidate/profile/ProfileHeader'
import ProfileAbout from '@/components/candidate/profile/ProfileAbout'
import ProfileDetails from '@/components/candidate/profile/ProfileDetails'
import ProfileSkeleton from '@/components/candidate/profile/ProfileSkeleton'

function getErrorMessage(error) {
  const status = error?.response?.status

  if (status === 401) {
    return 'Your session has expired. Please log in again.'
  }

  if (status === 403) {
    return 'You do not have permission to view this profile.'
  }

  if (status === 404) {
    return 'Candidate profile was not found.'
  }

  return (
    error?.response?.data?.detail ||
    error?.message ||
    'Unable to load your profile. Please try again.'
  )
}

export default function CandidateProfile() {
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)
  const [isEditing, setIsEditing] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    getCandidateProfile({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return

        setProfile(data)
        setError('')
      })
      .catch((requestError) => {
        if (controller.signal.aborted) return

        if ([401, 403, 404].includes(requestError?.response?.status)) {
          setProfile(null)
        }

        setError(getErrorMessage(requestError))
      })
      .finally(() => {
        if (controller.signal.aborted) return

        setIsLoading(false)
        setIsRefreshing(false)
      })

    return () => controller.abort()
  }, [requestVersion])

  function handleRefresh() {
    if (isLoading || isRefreshing) return

    setError('')
    setSuccessMessage('')

    if (profile) {
      setIsRefreshing(true)
    } else {
      setIsLoading(true)
    }

    setRequestVersion((value) => value + 1)
  }

  function handleEdit() {
    if (isLoading || isRefreshing || !profile) return

    setSuccessMessage('')
    setIsEditing(true)
  }

  function handleSaved(updatedProfile) {
    setProfile(updatedProfile)
    setError('')
    setSuccessMessage('Your profile was updated successfully.')
    setIsEditing(false)
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Candidate Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your professional identity on HireSmart.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isLoading || isRefreshing || isEditing}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? 'animate-spin' : ''}
          />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {successMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700"
        >
          <CheckCircle2 size={18} />
          {successMessage}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <div className="flex items-center gap-2">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading || isRefreshing || isEditing}
            className="font-semibold underline underline-offset-4 disabled:opacity-50"
          >
            Try Again
          </button>
        </div>
      )}

      {isLoading && <ProfileSkeleton />}

      {!isLoading && profile && (
        <>
          <ProfileHeader profile={profile} onEdit={handleEdit} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ProfileAbout bio={profile.bio} onEdit={handleEdit} />
            </div>

            <ProfileDetails profile={profile} onEdit={handleEdit} />
          </div>
        </>
      )}

      {isEditing && profile && (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditing(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  )
}
