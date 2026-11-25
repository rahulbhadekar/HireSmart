
import { useEffect, useRef, useState } from 'react'

import {
  X,
  Pencil,
  Save,
  LoaderCircle,
  AlertCircle,
  LockKeyhole,
} from 'lucide-react'


// ==========================================
// Editable Profile Fields
// ==========================================

const fields = [

  {
    name: 'first_name',
    label: 'First Name',
    placeholder: 'Enter your first name',
    required: true,
  },

  {
    name: 'last_name',
    label: 'Last Name',
    placeholder: 'Enter your last name',
    required: false,
  },

  {
    name: 'designation',
    label: 'Professional Designation',
    placeholder: 'e.g. Senior HR Manager',
    required: false,
  },

]


// ==========================================
// Initial Form Values
// ==========================================

function getInitialValues(profile) {

  return {
    first_name: profile?.first_name || '',
    last_name: profile?.last_name || '',
    designation: profile?.designation || '',
  }

}


// ==========================================
// Profile Edit Modal
// ==========================================

export default function ProfileEditModal({
  profile,
  onClose,
  onSave,
  isSaving = false,
  serverErrors = {},
  error = '',
}) {

  const dialogRef = useRef(null)

  const [formData, setFormData] = useState(
    () => getInitialValues(profile)
  )

  const [errors, setErrors] = useState({})


  // ========================================
  // Open Native Modal Dialog
  // ========================================

  useEffect(() => {

    const dialog = dialogRef.current

    const previousOverflow =
      document.body.style.overflow

    if (dialog && !dialog.open) {

      dialog.showModal()

    }

    document.body.style.overflow = 'hidden'

    return () => {

      if (dialog?.open) {

        dialog.close()

      }

      document.body.style.overflow =
        previousOverflow

    }

  }, [])


  // ========================================
  // Handle Input Changes
  // ========================================

  function handleChange(event) {

    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value,
    }))

    setErrors(previous => ({
      ...previous,
      [name]: '',
    }))

  }


  // ========================================
  // Validate Profile Form
  // ========================================

  function validateForm() {

    const nextErrors = {}

    if (!formData.first_name.trim()) {

      nextErrors.first_name =
        'First name is required.'

    }

    for (const field of fields) {

      if (formData[field.name].trim().length > 150) {

        nextErrors[field.name] =
          'Maximum 150 characters are allowed.'

      }

    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0

  }


  // ========================================
  // Submit Profile Changes
  // ========================================

  async function handleSubmit(event) {

    event.preventDefault()

    if (isSaving || !validateForm()) return

    const payload = {}

    for (const field of fields) {

      const value = formData[field.name].trim()

      if (value !== (profile?.[field.name] || '')) {

        payload[field.name] = value

      }

    }

    if (Object.keys(payload).length === 0) {

      onClose()

      return

    }

    await onSave(payload)

  }


  // ========================================
  // Prevent Closing During Save
  // ========================================

  function handleCancel(event) {

    event.preventDefault()

    if (!isSaving) {

      onClose()

    }

  }


  const hasChanges = fields.some(

    field =>
      formData[field.name].trim() !==
      (profile?.[field.name] || '')

  )


  return (

    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby="recruiter-edit-profile-title"
      className="
        fixed inset-0 m-auto
        max-h-[90dvh] w-[calc(100%-2rem)]
        max-w-xl overflow-y-auto
        rounded-2xl border border-slate-200
        bg-white p-0 shadow-2xl
        backdrop:bg-slate-950/60
        backdrop:backdrop-blur-sm
      "
    >

      {/* Modal Header */}

      <div className="
        flex items-start justify-between
        gap-4 border-b border-slate-200
        p-5 sm:p-6
      ">

        <div className="flex items-start gap-3">

          <div className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-indigo-100
            text-indigo-600
          ">

            <Pencil size={21} />

          </div>

          <div>

            <h2
              id="recruiter-edit-profile-title"
              className="text-lg font-bold text-slate-900"
            >

              Edit Professional Profile

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Update your personal and career details.

            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={isSaving}
          aria-label="Close profile editor"
          className="
            rounded-lg p-2 text-slate-500
            hover:bg-slate-100
            disabled:opacity-50
          "
        >

          <X size={21} />

        </button>

      </div>


      {/* Profile Form */}

      <form onSubmit={handleSubmit} noValidate>

        <div className="space-y-5 p-5 sm:p-6">

          {/* Server Error */}

          {error && (

            <div
              role="alert"
              className="
                flex items-start gap-2 rounded-xl
                border border-red-200 bg-red-50
                p-3 text-sm text-red-700
              "
            >

              <AlertCircle
                size={18}
                className="shrink-0"
              />

              {error}

            </div>

          )}


          {/* Editable Fields */}

          {fields.map(field => {

            const fieldError =
              errors[field.name] ||
              serverErrors[field.name]

            return (

              <div key={field.name}>

                <label
                  htmlFor={`recruiter-${field.name}`}
                  className="
                    mb-2 block text-sm
                    font-semibold text-slate-700
                  "
                >

                  {field.label}

                  {field.required && (

                    <span className="ml-1 text-red-500">

                      *

                    </span>

                  )}

                </label>

                <input
                  id={`recruiter-${field.name}`}
                  name={field.name}
                  type="text"
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  maxLength={150}
                  required={field.required}
                  disabled={isSaving}
                  aria-invalid={Boolean(fieldError)}
                  aria-describedby={
                    fieldError
                      ? `error-${field.name}`
                      : undefined
                  }
                  className={`
                    w-full rounded-xl border
                    px-4 py-3 text-sm text-slate-900
                    outline-none transition
                    focus:ring-2 focus:ring-indigo-100
                    disabled:bg-slate-100

                    ${
                      fieldError
                        ? 'border-red-400'
                        : 'border-slate-200 focus:border-indigo-500'
                    }
                  `}
                />

                {fieldError && (

                  <p
                    id={`error-${field.name}`}
                    className="mt-1.5 text-xs text-red-600"
                  >

                    {Array.isArray(fieldError)
                      ? fieldError.join(' ')
                      : fieldError}

                  </p>

                )}

              </div>

            )

          })}


          {/* Protected Fields Notice */}

          <div className="
            flex items-start gap-3 rounded-xl
            bg-indigo-50 p-4 text-xs
            leading-relaxed text-indigo-700
          ">

            <LockKeyhole
              size={17}
              className="mt-0.5 shrink-0"
            />

            <p>

              Your email, username, account role,
              company association and verification
              status cannot be changed here.

            </p>

          </div>

        </div>


        {/* Modal Footer */}

        <div className="
          flex flex-wrap justify-end gap-3
          border-t border-slate-200
          bg-slate-50 p-5 sm:p-6
        ">

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="
              rounded-xl border border-slate-200
              bg-white px-5 py-2.5 text-sm
              font-semibold text-slate-700
              hover:bg-slate-100
              disabled:opacity-50
            "
          >

            Cancel

          </button>

          <button
            type="submit"
            disabled={isSaving || !hasChanges}
            className="
              inline-flex items-center
              justify-center gap-2 rounded-xl
              bg-indigo-600 px-5 py-2.5
              text-sm font-semibold text-white
              hover:bg-indigo-700
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >

            {isSaving ? (

              <LoaderCircle
                size={17}
                className="animate-spin"
              />

            ) : (

              <Save size={17} />

            )}

            {isSaving ? 'Saving...' : 'Save Changes'}

          </button>

        </div>

      </form>

    </dialog>

  )

}
