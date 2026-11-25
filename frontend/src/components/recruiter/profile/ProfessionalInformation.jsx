
import {
  BriefcaseBusiness,
  Building2,
  BadgeCheck,
  ShieldAlert,
  Pencil,
} from 'lucide-react'


// ==========================================
// Professional Information Component
// ==========================================

export default function ProfessionalInformation({
  profile,
  onEdit,
  isSaving = false,
}) {

  const isVerified =
    profile?.is_verified === true

  const designation =
    profile?.designation ||
    'Not provided'

  const companyName =
    profile?.company_details?.name ||
    'No company associated'


  return (

    <section
      className="
        rounded-2xl border
        border-slate-200 bg-white
        p-5 shadow-sm sm:p-6
      "
    >

      {/* Section Header */}

      <div
        className="
          mb-6 flex flex-wrap
          items-start justify-between
          gap-3
        "
      >

        <div className="flex items-start gap-3">

          <div
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl bg-violet-100
              text-violet-600
            "
          >

            <BriefcaseBusiness size={22} />

          </div>

          <div>

            <h2
              className="
                text-lg font-bold
                text-slate-900
              "
            >

              Professional Information

            </h2>

            <p
              className="
                mt-1 text-sm text-slate-500
              "
            >

              Your recruitment and career details.

            </p>

          </div>

        </div>


        {/* Edit Button */}

        <button
          type="button"
          onClick={onEdit}
          disabled={isSaving}
          className="
            inline-flex items-center gap-2
            rounded-lg border
            border-slate-200 px-3 py-2
            text-xs font-semibold
            text-slate-700
            transition-colors
            hover:border-indigo-200
            hover:bg-indigo-50
            hover:text-indigo-600
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >

          <Pencil size={14} />

          Edit

        </button>

      </div>


      {/* Designation */}

      <div className="space-y-3">

        <div
          className="
            flex items-start gap-3
            rounded-xl border
            border-slate-100
            bg-slate-50/70 p-4
          "
        >

          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-violet-50
              text-violet-600
            "
          >

            <BriefcaseBusiness size={19} />

          </div>

          <div className="min-w-0">

            <p className="text-xs text-slate-500">

              Designation

            </p>

            <p
              className="
                mt-1 break-words
                text-sm font-semibold
                text-slate-900
              "
            >

              {designation}

            </p>

          </div>

        </div>


        {/* Associated Company */}

        <div
          className="
            flex items-start gap-3
            rounded-xl border
            border-slate-100
            bg-slate-50/70 p-4
          "
        >

          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-blue-50
              text-blue-600
            "
          >

            <Building2 size={19} />

          </div>

          <div className="min-w-0">

            <p className="text-xs text-slate-500">

              Associated Company

            </p>

            <p
              className="
                mt-1 break-words
                text-sm font-semibold
                text-slate-900
              "
            >

              {companyName}

            </p>

          </div>

        </div>


        {/* Verification Status */}

        <div
          className="
            flex items-start gap-3
            rounded-xl border
            border-slate-100
            bg-slate-50/70 p-4
          "
        >

          <div
            className={`
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl

              ${
                isVerified
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-amber-50 text-amber-600'
              }
            `}
          >

            {
              isVerified
                ? <BadgeCheck size={20} />
                : <ShieldAlert size={20} />
            }

          </div>

          <div>

            <p className="text-xs text-slate-500">

              Verification Status

            </p>

            <p
              className={`
                mt-1 text-sm font-semibold

                ${
                  isVerified
                    ? 'text-emerald-700'
                    : 'text-amber-700'
                }
              `}
            >

              {
                isVerified
                  ? 'Verified Recruiter'
                  : 'Not Verified'
              }

            </p>

          </div>

        </div>

      </div>

    </section>

  )

}
