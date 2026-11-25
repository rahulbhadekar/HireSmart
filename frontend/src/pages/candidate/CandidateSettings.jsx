
import { useEffect, useState } from 'react'

import {
  Settings,
  UserRound,
  ShieldCheck,
  Bell,
  Palette,
  LockKeyhole,
  UserCog,
  Sun,
  Moon,
  Monitor,
  Save,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  RefreshCw,
  TriangleAlert,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'

import {
  getCandidateSettings,
  updateAccountSettings,
  changePassword,
  updateNotificationPreferences,
  updateAppearanceSettings,
  deactivateAccount,
} from '@/services/settingsService'


// ==========================================
// Step 251 - Settings Configuration
// ==========================================

const TABS = [
  { id: 'account', label: 'Account', icon: UserRound },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'privacy', label: 'Privacy', icon: LockKeyhole },
  { id: 'management', label: 'Account Management', icon: UserCog },
]

const NOTIFICATION_OPTIONS = [
  {
    key: 'application_notifications',
    title: 'Application Updates',
    description: 'Receive application status and hiring updates.',
  },
  {
    key: 'resume_analysis_notifications',
    title: 'Resume Analysis',
    description: 'Receive alerts when resume analysis is completed.',
  },
  {
    key: 'job_recommendation_notifications',
    title: 'Job Recommendations',
    description: 'Receive personalized job recommendation alerts.',
  },
]

const THEMES = [
  {
    value: 'LIGHT',
    label: 'Light',
    icon: Sun,
    description: 'Clean and bright appearance.',
  },
  {
    value: 'DARK',
    label: 'Dark',
    icon: Moon,
    description: 'Comfortable low-light appearance.',
  },
  {
    value: 'SYSTEM',
    label: 'System',
    icon: Monitor,
    description: 'Follow your device preference.',
  },
]

const EMPTY_PASSWORDS = {
  current_password: '',
  new_password: '',
  confirm_password: '',
}

const INPUT_CLASS = `
  w-full rounded-xl border border-slate-200
  bg-white px-4 py-3 text-sm text-slate-900
  outline-none transition
  focus:border-violet-500 focus:ring-2
  focus:ring-violet-100
  disabled:bg-slate-100 disabled:text-slate-500
`

const BUTTON_CLASS = `
  inline-flex items-center justify-center gap-2
  rounded-xl bg-violet-600 px-5 py-3
  text-sm font-semibold text-white
  transition hover:bg-violet-700
  disabled:cursor-not-allowed disabled:opacity-50
`


// ==========================================
// Error Message Helper
// ==========================================

function getErrorMessage(error) {
  const data = error.response?.data

  if (typeof data === 'string') {
    return data
  }

  if (data && typeof data === 'object') {
    const messages = Object.entries(data)
      .flatMap(([field, value]) => {
        const label = field.replaceAll('_', ' ')

        if (Array.isArray(value)) {
          return value.map(message => `${label}: ${message}`)
        }

        if (typeof value === 'string') {
          return [`${label}: ${value}`]
        }

        return []
      })

    if (messages.length) {
      return messages.join(' ')
    }
  }

  return error.message || 'Something went wrong. Please try again.'
}


// ==========================================
// Reusable Settings Components
// ==========================================

function SectionCard({ icon: Icon, title, description, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
          <Icon size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {children}
      </div>
    </section>
  )
}


function FormField({
  label,
  value,
  onChange,
  type = 'text',
  disabled = false,
  required = false,
  autoComplete,
  maxLength,
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-slate-700">
        {label}
      </span>

      <input
        type={type}
        value={value ?? ''}
        onChange={onChange}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        className={INPUT_CLASS}
      />
    </label>
  )
}


function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  disabled,
}) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-slate-700">
        {label}
      </span>

      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          disabled={disabled}
          required
          maxLength={4096}
          className={`${INPUT_CLASS} pr-12`}
        />

        <button
          type="button"
          onClick={() => setVisible(previous => !previous)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-3 flex items-center text-slate-500"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </label>
  )
}


function SaveButton({ busy, children }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className={BUTTON_CLASS}
    >
      {busy
        ? <LoaderCircle size={17} className="animate-spin" />
        : <Save size={17} />
      }

      {busy ? 'Saving...' : children}
    </button>
  )
}


function NotificationToggle({
  title,
  description,
  checked,
  disabled,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-4 last:border-0">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          {title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={title}
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`
          relative h-7 w-12 shrink-0 rounded-full
          transition-colors
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-violet-600
          ${checked ? 'bg-violet-600' : 'bg-slate-300'}
        `}
      >
        <span
          className={`
            absolute left-1 top-1 h-5 w-5
            rounded-full bg-white shadow transition-transform
            ${checked ? 'translate-x-5' : 'translate-x-0'}
          `}
        />
      </button>
    </div>
  )
}


// ==========================================
// Main Candidate Settings Page
// ==========================================

function CandidateSettings() {
  const { logout, refreshUser } = useAuth()

  const [activeTab, setActiveTab] = useState('account')

  const [account, setAccount] = useState(null)
  const [settings, setSettings] = useState(null)

  const [accountForm, setAccountForm] = useState({
    first_name: '',
    last_name: '',
    username: '',
  })

  const [passwords, setPasswords] = useState(EMPTY_PASSWORDS)

  const [preferences, setPreferences] = useState({})

  const [theme, setTheme] = useState('SYSTEM')

  const [deactivationPassword, setDeactivationPassword] =
    useState('')

  const [confirmDeactivation, setConfirmDeactivation] =
    useState(false)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)


  // ==========================================
  // Load Candidate Settings
  // ==========================================

  useEffect(() => {
    const controller = new AbortController()

    async function loadSettings() {
      try {
        const data = await getCandidateSettings({
          signal: controller.signal,
        })

        if (controller.signal.aborted) return

        setAccount(data.account)
        setSettings(data.settings)

        setAccountForm({
          first_name: data.account.first_name ?? '',
          last_name: data.account.last_name ?? '',
          username: data.account.username,
        })

        setPreferences({
          application_notifications:
            data.settings.application_notifications,

          resume_analysis_notifications:
            data.settings.resume_analysis_notifications,

          job_recommendation_notifications:
            data.settings.job_recommendation_notifications,
        })

        setTheme(data.settings.theme)

        setError('')
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError))
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSettings()

    return () => controller.abort()
  }, [refreshKey])


  // ==========================================
  // Common Action Helpers
  // ==========================================

  function beginAction() {
    setSaving(true)
    setError('')
    setSuccess('')
  }

  function handleRefresh() {
    setLoading(true)
    setError('')
    setSuccess('')
    setRefreshKey(previous => previous + 1)
  }

  function handleTabChange(tab) {
    if (saving) return

    setActiveTab(tab)
    setError('')
    setSuccess('')

    setPasswords(EMPTY_PASSWORDS)
    setDeactivationPassword('')
    setConfirmDeactivation(false)
  }


  // ==========================================
  // Account Settings
  // ==========================================

  async function handleAccountSave(event) {
    event.preventDefault()

    if (saving) return

    beginAction()

    try {
      const payload = Object.fromEntries(
        Object.entries(accountForm).filter(
          ([field, value]) =>
            value.trim() !== (account[field] ?? ''),
        ),
      )

      if (!Object.keys(payload).length) {
        setSuccess('No account changes to save.')
        return
      }

      const data = await updateAccountSettings(payload)

      setAccount(data.account)

      setAccountForm({
        first_name: data.account.first_name ?? '',
        last_name: data.account.last_name ?? '',
        username: data.account.username,
      })

      try {
        await refreshUser()

        setSuccess(data.message || 'Account updated successfully.')
      } catch {
        setSuccess('Account saved. Reload the page to refresh your workspace information.')
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }


  // ==========================================
  // Password Settings
  // ==========================================

  async function handlePasswordChange(event) {
    event.preventDefault()

    if (saving) return

    beginAction()

    try {
      await changePassword(passwords)

      setPasswords(EMPTY_PASSWORDS)

      logout()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }


  // ==========================================
  // Notification Settings
  // ==========================================

  async function handleNotificationSave(event) {
    event.preventDefault()

    if (saving) return

    beginAction()

    try {
      const data = await updateNotificationPreferences(
        preferences,
      )

      setSettings(data.settings)

      setPreferences({
        application_notifications:
          data.settings.application_notifications,

        resume_analysis_notifications:
          data.settings.resume_analysis_notifications,

        job_recommendation_notifications:
          data.settings.job_recommendation_notifications,
      })

      setSuccess(
        data.message || 'Notification preferences saved.',
      )
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }


  // ==========================================
  // Appearance Settings
  // ==========================================

  async function handleAppearanceSave(event) {
    event.preventDefault()

    if (saving) return

    beginAction()

    try {
      const data = await updateAppearanceSettings(theme)

      setSettings(data.settings)
      setTheme(data.settings.theme)

      setSuccess('Appearance preference saved successfully.')
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }


  // ==========================================
  // Account Deactivation
  // ==========================================

  async function handleDeactivation(event) {
    event.preventDefault()

    if (saving || !confirmDeactivation) return

    beginAction()

    try {
      await deactivateAccount({
        password: deactivationPassword,
        confirm_deactivation: true,
      })

      setDeactivationPassword('')
      setConfirmDeactivation(false)

      logout()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }


  // ==========================================
  // Loading State
  // ==========================================

  if (loading) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-32 rounded-2xl bg-slate-200" />

        <div className="grid gap-5 lg:grid-cols-[250px_1fr]">
          <div className="h-80 rounded-2xl bg-slate-200" />
          <div className="h-96 rounded-2xl bg-slate-200" />
        </div>
      </div>
    )
  }


  // ==========================================
  // Initial Error State
  // ==========================================

  if (!account || !settings) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
        <AlertCircle
          size={36}
          className="mx-auto mb-4 text-red-500"
        />

        <h2 className="text-lg font-bold text-slate-900">
          Unable to load settings
        </h2>

        <p className="my-4 text-sm text-slate-500">
          {error}
        </p>

        <button
          onClick={handleRefresh}
          className={BUTTON_CLASS}
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    )
  }


  // ==========================================
  // Settings Dashboard UI
  // ==========================================

  return (
    <div className="space-y-6">

      {/* Premium Header */}

      <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 p-6 text-white shadow-lg sm:p-8">

        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/10" />

        <div className="pointer-events-none absolute -bottom-20 right-24 h-44 w-44 rounded-full bg-white/5" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/15 p-4">
              <Settings size={30} />
            </div>

            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                Settings
              </h1>

              <p className="mt-1 text-sm text-indigo-100">
                Personalize and secure your HireSmart experience.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleRefresh}
            className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium hover:bg-white/20 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

        </div>
      </header>


      {/* Feedback Messages */}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={19} className="shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          <CheckCircle2 size={19} className="shrink-0" />
          {success}
        </div>
      )}


      <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

        {/* Settings Navigation */}

        <nav
          aria-label="Settings sections"
          className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
        >
          <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Preferences
          </p>

          <div className="flex gap-2 overflow-x-auto lg:flex-col">

            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                disabled={saving}
                aria-current={activeTab === id ? 'page' : undefined}
                onClick={() => handleTabChange(id)}
                className={`
                  flex shrink-0 items-center gap-3
                  rounded-xl px-4 py-3 text-left
                  text-sm font-medium transition
                  ${activeTab === id
                    ? 'bg-violet-50 text-violet-700'
                    : 'text-slate-600 hover:bg-slate-50'
                  }
                `}
              >
                <Icon size={19} />
                {label}
              </button>
            ))}

          </div>
        </nav>


        {/* Settings Content */}

        <div className="min-w-0">

          {/* Account Settings */}

          {activeTab === 'account' && (
            <SectionCard
              icon={UserRound}
              title="Personal Information"
              description="Manage your personal account details."
            >
              <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xl font-bold text-violet-700">
                  {account.username.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">
                    {[account.first_name, account.last_name]
                      .filter(Boolean).join(' ') || account.username}
                  </p>

                  <p className="break-all text-sm text-slate-500">
                    {account.email}
                  </p>

                  <span className="text-xs font-medium text-violet-600">
                    Candidate Account
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleAccountSave}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">

                  <FormField
                    label="First Name"
                    value={accountForm.first_name}
                    disabled={saving}
                    autoComplete="given-name"
                    maxLength={150}
                    onChange={event =>
                      setAccountForm(previous => ({
                        ...previous,
                        first_name: event.target.value,
                      }))
                    }
                  />

                  <FormField
                    label="Last Name"
                    value={accountForm.last_name}
                    disabled={saving}
                    autoComplete="family-name"
                    maxLength={150}
                    onChange={event =>
                      setAccountForm(previous => ({
                        ...previous,
                        last_name: event.target.value,
                      }))
                    }
                  />

                </div>

                <FormField
                  label="Username"
                  value={accountForm.username}
                  disabled={saving}
                  required
                  maxLength={150}
                  autoComplete="username"
                  onChange={event =>
                    setAccountForm(previous => ({
                      ...previous,
                      username: event.target.value,
                    }))
                  }
                />

                <FormField
                  label="Email Address"
                  type="email"
                  value={account.email}
                  disabled
                />

                <p className="text-xs text-slate-500">
                  Email address and account role cannot currently be changed.
                </p>

                <SaveButton busy={saving}>
                  Save Changes
                </SaveButton>

              </form>
            </SectionCard>
          )}


          {/* Security Settings */}

          {activeTab === 'security' && (
            <SectionCard
              icon={ShieldCheck}
              title="Change Password"
              description="Protect your account with a strong password."
            >
              <form
                onSubmit={handlePasswordChange}
                className="space-y-5"
              >
                {[
                  ['current_password', 'Current Password'],
                  ['new_password', 'New Password'],
                  ['confirm_password', 'Confirm New Password'],
                ].map(([field, label]) => (
                  <PasswordField
                    key={field}
                    label={label}
                    value={passwords[field]}
                    disabled={saving}
                    autoComplete={
                      field === 'current_password'
                        ? 'current-password'
                        : 'new-password'
                    }
                    onChange={event =>
                      setPasswords(previous => ({
                        ...previous,
                        [field]: event.target.value,
                      }))
                    }
                  />
                ))}

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
                  Use at least 8 characters and avoid common
                  passwords or personal information.
                  You will need to log in again after changing
                  your password.
                </div>

                <SaveButton busy={saving}>
                  Update Password
                </SaveButton>

              </form>
            </SectionCard>
          )}


          {/* Notification Settings */}

          {activeTab === 'notifications' && (
            <SectionCard
              icon={Bell}
              title="Notification Preferences"
              description="Choose which notifications you want to receive."
            >
              <form onSubmit={handleNotificationSave}>

                {NOTIFICATION_OPTIONS.map(option => (
                  <NotificationToggle
                    key={option.key}
                    title={option.title}
                    description={option.description}
                    checked={Boolean(preferences[option.key])}
                    disabled={saving}
                    onChange={checked =>
                      setPreferences(previous => ({
                        ...previous,
                        [option.key]: checked,
                      }))
                    }
                  />
                ))}

                <p className="my-5 text-xs text-slate-500">
                  These preferences apply to new notifications.
                  Existing notifications will remain available.
                </p>

                <SaveButton busy={saving}>
                  Save Preferences
                </SaveButton>

              </form>
            </SectionCard>
          )}


          {/* Appearance Settings */}

          {activeTab === 'appearance' && (
            <SectionCard
              icon={Palette}
              title="Appearance"
              description="Manage your preferred workspace appearance."
            >
              <form
                onSubmit={handleAppearanceSave}
                className="space-y-5"
              >
                <div
                  role="group"
                  aria-label="Theme preference"
                  className="grid gap-4 sm:grid-cols-3"
                >
                  {THEMES.map(option => {
                    const Icon = option.icon

                    return (
                      <button
                        key={option.value}
                        type="button"
                        disabled={saving}
                        aria-pressed={theme === option.value}
                        onClick={() => setTheme(option.value)}
                        className={`
                          rounded-xl border-2 p-4
                          text-left transition
                          ${theme === option.value
                            ? 'border-violet-500 bg-violet-50'
                            : 'border-slate-200 hover:border-violet-200'
                          }
                        `}
                      >
                        <div className={`
                          mb-4 flex h-20 items-center
                          justify-center rounded-lg
                          ${option.value === 'DARK'
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700'
                          }
                        `}>
                          <Icon size={28} />
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-slate-800">
                            {option.label}
                          </p>

                          {theme === option.value && (
                            <CheckCircle2
                              size={18}
                              className="text-violet-600"
                            />
                          )}
                        </div>

                        <p className="mt-2 text-xs text-slate-500">
                          {option.description}
                        </p>
                      </button>
                    )
                  })}
                </div>

                <p className="text-sm text-slate-500">
                  Saved preference: {settings.theme}
                </p>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                  Your theme preference is saved to your account.
                  Full workspace theme switching is coming in a
                  future update.
                </div>

                <SaveButton busy={saving}>
                  Save Appearance
                </SaveButton>

              </form>
            </SectionCard>
          )}


          {/* Privacy Settings */}

          {activeTab === 'privacy' && (
            <SectionCard
              icon={LockKeyhole}
              title="Privacy Settings"
              description="Manage your profile privacy."
            >
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold text-slate-800">
                    Profile Visibility
                  </h3>

                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                    Coming Soon
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-500">
                  Recruiter discoverability controls will be
                  available after the privacy management
                  system is implemented.
                </p>
              </div>
            </SectionCard>
          )}


          {/* Account Management */}

          {activeTab === 'management' && (
            <SectionCard
              icon={UserCog}
              title="Account Management"
              description="Manage your account status."
            >
              <div className="rounded-xl border border-red-200 bg-red-50 p-5">

                <div className="flex items-center gap-3 text-red-700">
                  <TriangleAlert size={23} />

                  <h3 className="font-bold">
                    Deactivate Account
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-red-700">
                  Deactivating your account will disable your
                  access to HireSmart. Your profile and existing
                  data will be preserved.
                  Self-service reactivation is currently unavailable.
                </p>

                <form
                  onSubmit={handleDeactivation}
                  className="mt-5 space-y-5"
                >
                  <PasswordField
                    label="Confirm Your Password"
                    value={deactivationPassword}
                    disabled={saving}
                    autoComplete="current-password"
                    onChange={event =>
                      setDeactivationPassword(event.target.value)
                    }
                  />

                  <label className="flex items-start gap-3 text-sm text-red-800">
                    <input
                      type="checkbox"
                      checked={confirmDeactivation}
                      disabled={saving}
                      required
                      onChange={event =>
                        setConfirmDeactivation(event.target.checked)
                      }
                      className="mt-1 h-4 w-4 accent-red-600"
                    />

                    <span>
                      I understand that I will lose access to my
                      account and cannot reactivate it myself.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={
                      saving ||
                      !confirmDeactivation ||
                      !deactivationPassword
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {saving
                      ? <LoaderCircle size={17} className="animate-spin" />
                      : <TriangleAlert size={17} />
                    }

                    {saving ? 'Processing...' : 'Deactivate Account'}
                  </button>

                </form>
              </div>
            </SectionCard>
          )}

        </div>
      </div>
    </div>
  )
}

export default CandidateSettings
