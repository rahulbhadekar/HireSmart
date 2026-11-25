
import { useState } from 'react'

import {
  Link,
  Navigate,
} from 'react-router-dom'

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  UserRound,
  UserPlus,
  Mail,
  AtSign,
  LockKeyhole,
  Eye,
  EyeOff,
  Sparkles,
  Target,
  FileText,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'
import { registerUser } from '@/services/authService'
import { getApiErrorMessage } from '@/utils/apiError'
import { getDashboardPath } from '@/utils/authNavigation'


// Registration account types
const accountTypes = [
  {
    value: 'CANDIDATE',
    icon: UserRound,
    title: 'Candidate',
    description: 'Find your next opportunity',
  },
  {
    value: 'RECRUITER',
    icon: BriefcaseBusiness,
    title: 'Recruiter',
    description: 'Discover the right talent',
  },
]


// Platform features
const features = [
  {
    icon: Target,
    title: 'Intelligent Job Matching',
    description:
      'Discover opportunities that match your professional skills.',
  },
  {
    icon: FileText,
    title: 'Resume Insights',
    description:
      'Understand your strengths and identify missing skills.',
  },
  {
    icon: TrendingUp,
    title: 'Career Development',
    description:
      'Build your skills with personalized recommendations.',
  },
  {
    icon: Users,
    title: 'Professional Connections',
    description:
      'Connect candidates and recruiters in one platform.',
  },
]


// Reusable registration input
function FormField({
  name,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  autoComplete,
  disabled,
  maxLength,
  showVisibilityToggle = false,
  visible = false,
  onToggleVisibility,
}) {
  return (
    <div>

      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <div className="relative">

        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          maxLength={maxLength}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : undefined
          }
          className={`h-12 w-full rounded-xl border bg-white text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:opacity-60 ${
            Icon ? 'pl-12' : 'pl-4'
          } ${
            showVisibilityToggle ? 'pr-12' : 'pr-4'
          } ${
            error
              ? 'border-red-400 focus:ring-red-100'
              : 'border-slate-200 focus:border-violet-500 focus:ring-violet-100'
          }`}
        />

        {showVisibilityToggle && (
          <button
            type="button"
            onClick={onToggleVisibility}
            disabled={disabled}
            aria-label={
              visible
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
          >
            {visible ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        )}

      </div>

      {error && (
        <p
          id={`${name}-error`}
          className="mt-2 text-sm text-red-600"
        >
          {error}
        </p>
      )}

    </div>
  )
}


// Password strength indicator
function PasswordStrength({ password }) {
  const checks = [
    password.length >= 8,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ]

  const score = checks.filter(Boolean).length

  const level =
    password.length < 8
      ? Math.min(score, 1)
      : Math.min(score, 4)

  const labels = [
    'Very weak',
    'Weak',
    'Fair',
    'Good',
    'Strong',
  ]

  const colors = [
    'bg-slate-200',
    'bg-red-500',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-green-500',
  ]

  const conditions = [
    {
      label: 'At least 8 characters',
      valid: checks[0],
    },
    {
      label: 'Uppercase and lowercase letters',
      valid: checks[1] && checks[2],
    },
    {
      label: 'At least one number',
      valid: checks[3],
    },
    {
      label: 'At least one special character',
      valid: checks[4],
    },
  ]

  if (!password) {
    return null
  }

  return (
    <div className="mt-3 space-y-3">

      <div className="grid grid-cols-4 gap-2">

        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className={`h-1.5 rounded-full transition-colors ${
              item <= level
                ? colors[level]
                : 'bg-slate-200'
            }`}
          />
        ))}

      </div>

      <p className="text-xs font-medium text-slate-600">
        Password strength: {labels[level]}
      </p>

      <div className="grid gap-2 sm:grid-cols-2">

        {conditions.map((condition) => (
          <div
            key={condition.label}
            className="flex items-center gap-2"
          >

            <CheckCircle2
              className={`h-3.5 w-3.5 shrink-0 ${
                condition.valid
                  ? 'text-green-500'
                  : 'text-slate-300'
              }`}
            />

            <span
              className={`text-xs ${
                condition.valid
                  ? 'text-green-700'
                  : 'text-slate-500'
              }`}
            >
              {condition.label}
            </span>

          </div>
        ))}

      </div>

    </div>
  )
}


// Registration page
function RegisterPage() {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()

  const [role, setRole] = useState('CANDIDATE')

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    confirm_password: '',
  })

  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [showPassword, setShowPassword] =
    useState(false)

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false)

  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)


  // Update form fields
  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
      ...(name === 'password'
        ? { confirm_password: '' }
        : {}),
    }))

    setServerError('')
  }


  // Client-side validation
  function validateForm() {
    const newErrors = {}

    const firstName = formData.first_name.trim()
    const lastName = formData.last_name.trim()
    const username = formData.username.trim()
    const email = formData.email.trim()
    const password = formData.password

    if (!firstName) {
      newErrors.first_name = 'First name is required.'
    } else if (firstName.length > 150) {
      newErrors.first_name =
        'First name is too long.'
    }

    if (!lastName) {
      newErrors.last_name = 'Last name is required.'
    } else if (lastName.length > 150) {
      newErrors.last_name =
        'Last name is too long.'
    }

    if (!username) {
      newErrors.username = 'Username is required.'
    } else if (username.length < 3) {
      newErrors.username =
        'Username must contain at least 3 characters.'
    } else if (username.length > 150) {
      newErrors.username = 'Username is too long.'
    } else if (!/^[a-zA-Z0-9_.@+-]+$/.test(username)) {
      newErrors.username =
        'Username contains invalid characters.'
    }

    if (!email) {
      newErrors.email = 'Email address is required.'
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email =
        'Please enter a valid email address.'
    }

    if (!password) {
      newErrors.password = 'Password is required.'
    } else if (password.length < 8) {
      newErrors.password =
        'Password must contain at least 8 characters.'
    }

    if (!formData.confirm_password) {
      newErrors.confirm_password =
        'Please confirm your password.'
    } else if (
      password !== formData.confirm_password
    ) {
      newErrors.confirm_password =
        'Passwords do not match.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }


  // Handle Django REST Framework validation errors
  function handleBackendError(error) {
    const responseData = error.response?.data

    if (
      error.response?.status === 400 &&
      responseData &&
      typeof responseData === 'object'
    ) {
      const fieldErrors = {}

      Object.keys(formData).forEach((field) => {
        const fieldError = responseData[field]

        if (Array.isArray(fieldError)) {
          fieldErrors[field] = fieldError.join(' ')
        } else if (typeof fieldError === 'string') {
          fieldErrors[field] = fieldError
        }
      })

      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors)

        setServerError(
          'Please correct the highlighted fields.',
        )

        return
      }
    }

    setServerError(getApiErrorMessage(error))
  }


  // Registration API integration
  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting || loading || success) {
      return
    }

    setServerError('')

    if (!validateForm()) {
      return
    }

    setSubmitting(true)

    try {
      const userData = {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
      }

      await registerUser(role, userData)

      setFormData((previous) => ({
        ...previous,
        password: '',
        confirm_password: '',
      }))

      setSuccess(true)

    } catch (error) {
      handleBackendError(error)

    } finally {
      setSubmitting(false)
    }
  }


  // Redirect existing authenticated users
  if (isAuthenticated && user) {
    return (
      <Navigate
        to={getDashboardPath(user.role)}
        replace
      />
    )
  }


  // Session loading screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div
          role="status"
          className="flex flex-col items-center gap-4"
        >

          <LoaderCircle className="h-9 w-9 animate-spin text-violet-600" />

          <p className="text-sm text-slate-600">
            Checking your session...
          </p>

        </div>

      </div>
    )
  }


  return (
    <main className="min-h-screen bg-white">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Branding Section */}
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-violet-950 via-violet-800 to-indigo-700 p-12 text-white lg:flex lg:flex-col">

          {/* Decorative Background */}
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-40 -left-28 h-96 w-96 rounded-full bg-violet-400/20"
          />

          {/* Logo */}
          <Link
            to="/"
            className="relative z-10 inline-flex w-fit items-center gap-3"
          >

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">

              <BriefcaseBusiness className="h-6 w-6" />

            </div>

            <span className="text-2xl font-bold tracking-tight">
              HireSmart
            </span>

          </Link>


          {/* Branding Content */}
          <div className="relative z-10 my-auto max-w-xl py-16">

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-violet-100">

              <Sparkles className="h-4 w-4" />

              Your career starts here

            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              Build your future with HireSmart.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-violet-100">
              Connect your talent with the right
              opportunities. Discover smarter ways
              to build your professional journey.
            </p>


            {/* Platform Features */}
            <div className="mt-12 space-y-7">

              {features.map((feature) => {
                const FeatureIcon = feature.icon

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">

                      <FeatureIcon className="h-6 w-6 text-violet-100" />

                    </div>

                    <div>

                      <h2 className="font-semibold">
                        {feature.title}
                      </h2>

                      <p className="mt-1 text-sm leading-relaxed text-violet-200">
                        {feature.description}
                      </p>

                    </div>

                  </div>
                )
              })}

            </div>

          </div>


          {/* Branding Footer */}
          <div className="relative z-10 flex items-center gap-2 text-sm text-violet-200">

            <CheckCircle2 className="h-4 w-4" />

            Build skills. Find opportunities.
            Grow your career.

          </div>

        </section>


        {/* Right Registration Section */}
        <section className="flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:px-16">

          {/* Top Navigation */}
          <div className="flex items-center justify-between">

            <Link
              to="/"
              className="inline-flex items-center gap-2 lg:invisible"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">

                <BriefcaseBusiness className="h-5 w-5" />

              </div>

              <span className="text-xl font-bold text-slate-900">
                Hire
                <span className="text-violet-600">
                  Smart
                </span>
              </span>

            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
            >

              <ArrowLeft className="h-4 w-4" />

              Back to home

            </Link>

          </div>


          {/* Registration Container */}
          <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center py-10">

            {success ? (

              /* Successful Registration */
              <div
                role="status"
                className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center"
              >

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">

                  <CheckCircle2 className="h-10 w-10 text-green-600" />

                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                  Account created successfully!
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">

                  Welcome to HireSmart,
                  {' '}
                  {formData.first_name.trim()}!
                  Your
                  {' '}
                  {role.toLowerCase()}
                  {' '}
                  account is ready.

                </p>

                <p className="mt-3 text-sm text-slate-600">
                  Sign in to start your professional journey.
                </p>

                <Link
                  to="/login"
                  replace
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-4 font-semibold text-white transition hover:bg-violet-700"
                >

                  Continue to Login

                  <ArrowRight className="h-5 w-5" />

                </Link>

              </div>

            ) : (

              <>

                {/* Registration Header */}
                <div className="mb-7">

                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">

                    <UserPlus className="h-7 w-7" />

                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Create your account
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
                    Join HireSmart and take the next
                    step in your professional journey.
                  </p>

                </div>


                {/* Account Type Selection */}
                <fieldset className="mb-7">

                  <legend className="mb-3 text-sm font-semibold text-slate-700">
                    I want to join as
                  </legend>

                  <div className="grid grid-cols-2 gap-3">

                    {accountTypes.map((account) => {
                      const AccountIcon = account.icon

                      const selected =
                        role === account.value

                      return (
                        <label
                          key={account.value}
                          className={`cursor-pointer rounded-2xl border p-4 transition focus-within:ring-4 focus-within:ring-violet-100 ${
                            selected
                              ? 'border-violet-500 bg-violet-50'
                              : 'border-slate-200 bg-white hover:border-violet-300'
                          } ${
                            submitting
                              ? 'pointer-events-none opacity-60'
                              : ''
                          }`}
                        >

                          <input
                            type="radio"
                            name="role"
                            value={account.value}
                            checked={selected}
                            onChange={() => {
                              setRole(account.value)
                              setServerError('')
                            }}
                            disabled={submitting}
                            className="sr-only"
                          />

                          <div className="mb-3 flex items-center justify-between">

                            <AccountIcon
                              className={`h-6 w-6 ${
                                selected
                                  ? 'text-violet-600'
                                  : 'text-slate-400'
                              }`}
                            />

                            {selected && (
                              <CheckCircle2 className="h-5 w-5 text-violet-600" />
                            )}

                          </div>

                          <p
                            className={`font-semibold ${
                              selected
                                ? 'text-violet-700'
                                : 'text-slate-800'
                            }`}
                          >
                            {account.title}
                          </p>

                          <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            {account.description}
                          </p>

                        </label>
                      )
                    })}

                  </div>

                </fieldset>


                {/* Backend Error Message */}
                {serverError && (
                  <div
                    role="alert"
                    className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >

                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                    <span>{serverError}</span>

                  </div>
                )}


                {/* Registration Form */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >

                  {/* Name Fields */}
                  <div className="grid gap-4 sm:grid-cols-2">

                    <FormField
                      name="first_name"
                      label="First name"
                      placeholder="First name"
                      value={formData.first_name}
                      onChange={handleChange}
                      error={errors.first_name}
                      autoComplete="given-name"
                      maxLength={150}
                      disabled={submitting}
                    />

                    <FormField
                      name="last_name"
                      label="Last name"
                      placeholder="Last name"
                      value={formData.last_name}
                      onChange={handleChange}
                      error={errors.last_name}
                      autoComplete="family-name"
                      maxLength={150}
                      disabled={submitting}
                    />

                  </div>


                  {/* Username */}
                  <FormField
                    name="username"
                    label="Username"
                    placeholder="Choose your username"
                    value={formData.username}
                    onChange={handleChange}
                    error={errors.username}
                    icon={AtSign}
                    autoComplete="username"
                    maxLength={150}
                    disabled={submitting}
                  />


                  {/* Email */}
                  <FormField
                    name="email"
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    icon={Mail}
                    autoComplete="email"
                    maxLength={254}
                    disabled={submitting}
                  />


                  {/* Password */}
                  <div>

                    <FormField
                      name="password"
                      label="Password"
                      type={
                        showPassword
                          ? 'text'
                          : 'password'
                      }
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      error={errors.password}
                      icon={LockKeyhole}
                      autoComplete="new-password"
                      disabled={submitting}
                      showVisibilityToggle
                      visible={showPassword}
                      onToggleVisibility={() => {
                        setShowPassword(
                          (previous) => !previous,
                        )
                      }}
                    />

                    <PasswordStrength
                      password={formData.password}
                    />

                  </div>


                  {/* Confirm Password */}
                  <FormField
                    name="confirm_password"
                    label="Confirm password"
                    type={
                      showConfirmPassword
                        ? 'text'
                        : 'password'
                    }
                    placeholder="Re-enter your password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                    error={errors.confirm_password}
                    icon={LockKeyhole}
                    autoComplete="new-password"
                    disabled={submitting}
                    showVisibilityToggle
                    visible={showConfirmPassword}
                    onToggleVisibility={() => {
                      setShowConfirmPassword(
                        (previous) => !previous,
                      )
                    }}
                  />


                  {/* Password Match Indicator */}
                  {formData.confirm_password &&
                    formData.password ===
                      formData.confirm_password && (

                    <div className="flex items-center gap-2 text-sm text-green-600">

                      <CheckCircle2 className="h-4 w-4" />

                      Passwords match

                    </div>

                  )}


                  {/* Registration Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {submitting ? (

                      <>

                        <LoaderCircle className="h-5 w-5 animate-spin" />

                        Creating your account...

                      </>

                    ) : (

                      <>

                        Create
                        {' '}
                        {role === 'CANDIDATE'
                          ? 'candidate'
                          : 'recruiter'}
                        {' '}
                        account

                        <ArrowRight className="h-5 w-5" />

                      </>

                    )}

                  </button>

                </form>


                {/* Login Link */}
                <p className="mt-7 text-center text-sm text-slate-500">

                  Already have an account?
                  {' '}

                  <Link
                    to="/login"
                    className="font-semibold text-violet-600 hover:text-violet-800 hover:underline"
                  >
                    Sign in
                  </Link>

                </p>

              </>

            )}

          </div>


          {/* Footer */}
          <footer className="text-center text-xs text-slate-400">

            © {new Date().getFullYear()} HireSmart.
            All rights reserved.

          </footer>

        </section>

      </div>

    </main>
  )
}

export default RegisterPage
