
import { useState } from 'react'

import {
  Link,
  Navigate,
  useNavigate,
} from 'react-router-dom'

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Sparkles,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  FileText,
  Target,
  TrendingUp,
} from 'lucide-react'

import useAuth from '@/hooks/useAuth'
import { getApiErrorMessage } from '@/utils/apiError'
import { getDashboardPath } from '@/utils/authNavigation'

const features = [
  {
    icon: Target,
    title: 'Intelligent Job Matching',
    description: 'Discover jobs that match your professional skills.',
  },
  {
    icon: FileText,
    title: 'Resume Analysis',
    description: 'Understand your resume strengths and skill gaps.',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Get personalized recommendations to improve your skills.',
  },
]

function LoginPage() {
  const navigate = useNavigate()

  const {
    user,
    login,
    loading,
    isAuthenticated,
  } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))

    setServerError('')
  }

  function validateForm() {
    const newErrors = {}

    const email = formData.email.trim()

    if (!email) {
      newErrors.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting || loading) {
      return
    }

    setServerError('')

    if (!validateForm()) {
      return
    }

    setSubmitting(true)

    try {
      const currentUser = await login({
        email: formData.email.trim(),
        password: formData.password,
      })

      navigate(
        getDashboardPath(currentUser.role),
        { replace: true },
      )
    } catch (error) {
      const status = error.response?.status

      if (status === 401) {
        setServerError(
          'Invalid email or password. Please try again.',
        )
      } else {
        setServerError(getApiErrorMessage(error))
      }
    } finally {
      setSubmitting(false)
    }
  }

  // Redirect users who already have an active session
  if (isAuthenticated && user) {
    return (
      <Navigate
        to={getDashboardPath(user.role)}
        replace
      />
    )
  }

  // Wait until the existing session is checked
  if (loading && !submitting) {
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

          {/* Brand */}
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

              Smarter career opportunities
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              Your next opportunity starts here.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-violet-100">
              Connect your skills with the right opportunities.
              Build a stronger profile and take the next step
              in your professional journey.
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
                      <h2 className="font-semibold text-white">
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

          <div className="relative z-10 flex items-center gap-2 text-sm text-violet-200">

            <CheckCircle2 className="h-4 w-4" />

            Build skills. Find opportunities. Grow your career.

          </div>

        </section>

        {/* Right Login Section */}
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
                Hire<span className="text-violet-600">Smart</span>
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

          {/* Login Form Container */}
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">

            <div className="mb-9">

              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <LockKeyhole className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Welcome back
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
                Sign in to your HireSmart account and continue
                your professional journey.
              </p>

            </div>

            {/* Backend Error */}
            {serverError && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                <span>{serverError}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >

              {/* Email Field */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">

                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    disabled={submitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'email-error' : undefined
                    }
                    className={`h-13 w-full rounded-xl border bg-white pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-100'
                        : 'border-slate-200 focus:border-violet-500 focus:ring-violet-100'
                    }`}
                  />

                </div>

                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-2 text-sm text-red-600"
                  >
                    {errors.email}
                  </p>
                )}

              </div>

              {/* Password Field */}
              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    disabled={submitting}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'password-error' : undefined
                    }
                    className={`h-13 w-full rounded-xl border bg-white pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                      errors.password
                        ? 'border-red-400 focus:ring-red-100'
                        : 'border-slate-200 focus:border-violet-500 focus:ring-violet-100'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setShowPassword((previous) => !previous)
                    }}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>

                </div>

                {errors.password && (
                  <p
                    id="password-error"
                    className="mt-2 text-sm text-red-600"
                  >
                    {errors.password}
                  </p>
                )}

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting || loading}
                className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <LoaderCircle className="h-5 w-5 animate-spin" />

                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in

                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>

            </form>

            {/* Registration Link */}
            <p className="mt-8 text-center text-sm text-slate-500">
              New to HireSmart?{' '}

              <Link
                to="/register"
                className="font-semibold text-violet-600 hover:text-violet-800 hover:underline"
              >
                Create an account
              </Link>

            </p>

            {/* Security Information */}
            <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400">

              <ShieldCheck className="h-4 w-4 shrink-0" />

              Secure account access

            </div>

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

export default LoginPage
