import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  Users,
  BriefcaseBusiness,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Send,
  MessageCircle,
  Mail,
  ChevronDown,
  LoaderCircle,
} from 'lucide-react'

import { publicApi } from '@/services/api'

const INITIAL_FORM = {
  full_name: '',
  email: '',
  category: 'GENERAL',
  subject: '',
  message: '',
  website: '',
}

const categories = [
  { value: 'GENERAL', label: 'General Inquiry' },
  { value: 'CANDIDATE', label: 'Candidate Support' },
  { value: 'RECRUITER', label: 'Recruiter Support' },
  { value: 'TECHNICAL', label: 'Technical Support' },
  { value: 'FEEDBACK', label: 'Feedback' },
  { value: 'OTHER', label: 'Other' },
]

const supportOptions = [
  {
    icon: Users,
    title: 'Candidate Support',
    description:
      'Need help with your profile, resume analysis, job search or applications?',
    category: 'CANDIDATE',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Recruiter Support',
    description:
      'Have questions about your recruiter workspace or candidate matching?',
    category: 'RECRUITER',
  },
  {
    icon: ShieldCheck,
    title: 'Technical Support',
    description:
      'Facing an account issue, technical error or security concern?',
    category: 'TECHNICAL',
  },
]

const faqs = [
  {
    question: 'What is HireSmart?',
    answer:
      'HireSmart is a recruitment platform that combines job discovery, resume analysis, skill matching and recruitment tools.',
  },
  {
    question: 'How can I apply for a job?',
    answer:
      'Create a candidate account, explore available jobs, open the job details and submit your application.',
  },
  {
    question: 'How does AI candidate matching work?',
    answer:
      'HireSmart evaluates available job-related evidence, including skills and experience, to provide explainable matching results. Hiring decisions remain with human recruiters.',
  },
  {
    question: 'Can I contact HireSmart without an account?',
    answer:
      'Yes. You can submit an inquiry through this contact form without registering or signing in.',
  },
  {
    question: 'How can I report a technical problem?',
    answer:
      'Select Technical Support in the contact form and describe the problem. Include the affected page and relevant details, but never share passwords or access tokens.',
  },
  {
    question: 'What happens after I submit a message?',
    answer:
      'Your inquiry is stored for review by an authorized administrator. Submission does not guarantee an immediate response.',
  },
]

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 disabled:opacity-60'

function validateForm(form) {
  const errors = {}

  if (form.full_name.trim().length < 2) {
    errors.full_name = 'Please enter your full name.'
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      form.email.trim()
    )
  ) {
    errors.email = 'Please enter a valid email address.'
  }

  if (
    !categories.some(
      (category) => category.value === form.category
    )
  ) {
    errors.category = 'Please select a valid category.'
  }

  if (form.subject.trim().length < 5) {
    errors.subject = 'Subject must contain at least 5 characters.'
  }

  if (form.message.trim().length < 20) {
    errors.message = 'Message must contain at least 20 characters.'
  }

  if (form.message.length > 3000) {
    errors.message = 'Message cannot exceed 3000 characters.'
  }

  return errors
}

function FieldError({ message, id }) {
  if (!message) return null

  return (
    <p
      id={id}
      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
    >
      <AlertCircle size={14} />
      {message}
    </p>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')
  const [activeFaq, setActiveFaq] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))

    setServerError('')
    setSuccess(false)
  }

  function selectCategory(category) {
    if (submitting) return

    setForm((previous) => ({
      ...previous,
      category,
    }))

    setSuccess(false)
    setServerError('')

    setErrors((previous) => ({
      ...previous,
      category: '',
    }))

    document
      .getElementById('contact-form')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return

    setSuccess(false)
    setServerError('')

    const validationErrors = validateForm(form)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      const response = await publicApi.post(
        '/contact/',
        {
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          category: form.category,
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }
      )

      if (
        response.status !== 201 ||
        response.data?.success !== true
      ) {
        throw new Error('Unexpected response')
      }

      setSuccess(true)
      setForm(INITIAL_FORM)
      setErrors({})
    } catch (error) {
      const response = error.response
      const data = response?.data

      if (response?.status === 429) {
        setServerError(
          'Too many requests. Please wait before submitting another message.'
        )
      } else if (
        response?.status === 400 &&
        data &&
        typeof data === 'object'
      ) {
        const fieldErrors = {}

        for (const field of [
          'full_name',
          'email',
          'category',
          'subject',
          'message',
        ]) {
          if (Array.isArray(data[field])) {
            fieldErrors[field] = data[field][0]
          } else if (typeof data[field] === 'string') {
            fieldErrors[field] = data[field]
          }
        }

        setErrors(fieldErrors)

        setServerError(
          'Please review your information and try again.'
        )
      } else {
        setServerError(
          'Unable to submit your message. Please try again later.'
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="overflow-hidden bg-white">

      {/* =====================================
          Hero Section
      ====================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-violet-950 via-violet-800 to-indigo-700 px-4 py-20 text-center text-white md:py-28">

        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest">

            <Sparkles size={16} />

            Contact HireSmart

          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-6xl">

            Let's Start a

            <span className="block text-violet-200">
              Conversation.
            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-violet-100">

            Have a question, need support or want
            to share your feedback? We would love
            to hear from you.

          </p>

          <a
            href="#contact-form"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 transition hover:bg-violet-100"
          >
            Send a Message

            <ArrowRight size={18} />
          </a>

        </div>

      </section>

      {/* =====================================
          Support Categories
      ====================================== */}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">

        <div className="mb-10 text-center">

          <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
            We're Here to Help
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-900">
            How Can We Help You?
          </h2>

          <p className="mt-3 text-slate-500">
            Choose the support category that suits your needs.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {supportOptions.map((option) => (
            <button
              key={option.category}
              type="button"
              disabled={submitting}
              onClick={() => selectCategory(option.category)}
              className="group rounded-3xl border border-slate-200 bg-white p-7 text-left transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl disabled:opacity-60"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">

                <option.icon size={28} />

              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {option.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {option.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-600">

                Get Support

                <ArrowRight size={16} />

              </span>

            </button>
          ))}

        </div>

      </section>

      {/* =====================================
          Contact Form
      ====================================== */}

      <section
        id="contact-form"
        className="scroll-mt-24 bg-slate-50 px-4 py-16 md:py-20"
      >

        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.6fr]">

          {/* Contact Information */}

          <aside className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-950 to-indigo-800 p-8 text-white md:p-10">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />

            <div className="relative">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">

                <MessageCircle size={32} />

              </div>

              <h2 className="mt-7 text-3xl font-extrabold">
                Get in Touch
              </h2>

              <p className="mt-4 leading-8 text-violet-100">

                Whether you are exploring career
                opportunities, using our recruitment
                tools or sharing suggestions, your
                feedback helps improve HireSmart.

              </p>

              <div className="mt-9 space-y-6">

                {[
                  {
                    icon: Mail,
                    title: 'General Inquiries',
                    description:
                      'Submit your questions using our contact form.',
                  },
                  {
                    icon: Users,
                    title: 'Account Assistance',
                    description:
                      'Get help with candidate and recruiter accounts.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Responsible Support',
                    description:
                      'Never include passwords, tokens or sensitive documents.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">

                      <item.icon size={22} />

                    </div>

                    <div>

                      <h3 className="font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-violet-200">
                        {item.description}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

              <div className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-5">

                <h3 className="font-bold">
                  Looking for opportunities?
                </h3>

                <p className="mt-2 text-sm leading-6 text-violet-200">
                  Explore available jobs on HireSmart.
                </p>

                <Link
                  to="/jobs"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  Browse Jobs

                  <ArrowRight size={16} />

                </Link>

              </div>

            </div>

          </aside>

          {/* Form Container */}

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">

            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
              Send Us a Message
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Fill out the form below to submit your inquiry.
              All visible fields are required.
            </p>

            {/* Success Message */}

            {success && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
              >

                <CheckCircle2
                  size={25}
                  className="shrink-0 text-emerald-600"
                />

                <div>

                  <h3 className="font-bold text-emerald-800">
                    Message submitted successfully!
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-emerald-700">
                    Thank you for contacting HireSmart.
                    Your inquiry has been recorded for review.
                  </p>

                </div>

              </div>
            )}

            {/* Error Message */}

            {serverError && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >

                <AlertCircle
                  size={20}
                  className="shrink-0"
                />

                {serverError}

              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 space-y-6"
            >

              <div className="grid gap-6 sm:grid-cols-2">

                {/* Full Name */}

                <div>

                  <label
                    htmlFor="full_name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full Name *
                  </label>

                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    maxLength={120}
                    disabled={submitting}
                    required
                    aria-invalid={Boolean(errors.full_name)}
                    aria-describedby={
                      errors.full_name
                        ? 'full-name-error'
                        : undefined
                    }
                    className={INPUT_CLASS}
                  />

                  <FieldError
                    id="full-name-error"
                    message={errors.full_name}
                  />

                </div>

                {/* Email */}

                <div>

                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    maxLength={254}
                    disabled={submitting}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email
                        ? 'email-error'
                        : undefined
                    }
                    className={INPUT_CLASS}
                  />

                  <FieldError
                    id="email-error"
                    message={errors.email}
                  />

                </div>

              </div>

              {/* Category */}

              <div>

                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Inquiry Category *
                </label>

                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  disabled={submitting}
                  required
                  aria-invalid={Boolean(errors.category)}
                  aria-describedby={
                    errors.category
                      ? 'category-error'
                      : undefined
                  }
                  className={INPUT_CLASS}
                >

                  {categories.map((category) => (
                    <option
                      key={category.value}
                      value={category.value}
                    >
                      {category.label}
                    </option>
                  ))}

                </select>

                <FieldError
                  id="category-error"
                  message={errors.category}
                />

              </div>

              {/* Subject */}

              <div>

                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject *
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is your inquiry about?"
                  maxLength={200}
                  disabled={submitting}
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject
                      ? 'subject-error'
                      : undefined
                  }
                  className={INPUT_CLASS}
                />

                <FieldError
                  id="subject-error"
                  message={errors.subject}
                />

              </div>

              {/* Message */}

              <div>

                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  maxLength={3000}
                  disabled={submitting}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? 'message-error'
                      : 'message-count'
                  }
                  className={`${INPUT_CLASS} resize-y`}
                />

                <div className="mt-2 flex justify-between">

                  <FieldError
                    id="message-error"
                    message={errors.message}
                  />

                  <span
                    id="message-count"
                    className="ml-auto text-xs text-slate-400"
                  >
                    {form.message.length}/3000
                  </span>

                </div>

              </div>

              {/* Hidden Spam Protection */}

              <div
                className="hidden"
                aria-hidden="true"
              >

                <input
                  name="website"
                  type="text"
                  value={form.website}
                  onChange={handleChange}
                  autoComplete="off"
                  tabIndex={-1}
                />

              </div>

              {/* Privacy Notice */}

              <div className="flex items-start gap-3 rounded-xl bg-violet-50 p-4">

                <ShieldCheck
                  size={21}
                  className="shrink-0 text-violet-600"
                />

                <p className="text-xs leading-6 text-slate-600">

                  Your contact details and message
                  will be stored for inquiry management.
                  Please do not include passwords,
                  financial information or sensitive
                  personal documents.

                </p>

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-4 font-bold text-white shadow-lg transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >

                {submitting ? (
                  <>

                    <LoaderCircle
                      size={20}
                      className="animate-spin"
                    />

                    Sending Message...

                  </>
                ) : (
                  <>

                    <Send size={19} />

                    Send Message

                  </>
                )}

              </button>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================
          Frequently Asked Questions
      ====================================== */}

      <section className="mx-auto max-w-4xl px-4 py-20">

        <div className="mb-12 text-center">

          <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
            FAQ
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Find answers to common questions about HireSmart.
          </p>

        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index

            return (
              <article
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? 'border-violet-300 bg-violet-50'
                    : 'border-slate-200 bg-white'
                }`}
              >

                <h3>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveFaq(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-slate-800 md:p-6"
                  >

                    {faq.question}

                    <ChevronDown
                      size={21}
                      className={`shrink-0 text-violet-600 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />

                  </button>

                </h3>

                <div
                  id={`faq-answer-${index}`}
                  hidden={!isOpen}
                  className="px-5 pb-6 text-sm leading-7 text-slate-600 md:px-6"
                >

                  {faq.answer}

                </div>

              </article>
            )
          })}

        </div>

      </section>

      {/* =====================================
          Final Call to Action
      ====================================== */}

      <section className="bg-gradient-to-r from-violet-700 to-indigo-700 px-4 py-16 text-center text-white">

        <h2 className="text-3xl font-extrabold md:text-4xl">
          Your Next Opportunity Awaits.
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-violet-100">
          Discover opportunities and build your
          professional journey with HireSmart.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 transition hover:bg-violet-100"
          >

            Explore Jobs

            <ArrowRight size={18} />

          </Link>

          <Link
            to="/about"
            className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-semibold transition hover:bg-white/20"
          >
            About HireSmart
          </Link>

        </div>

      </section>

    </div>
  )
}