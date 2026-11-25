
import {
  BadgeCheck,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  Pencil,
  ShieldAlert,
  UserRound,
} from 'lucide-react'


// ==========================================
// Generate Profile Initials
// ==========================================

function getInitials(profile) {

  const firstName = profile?.first_name?.trim() || ''
  const lastName = profile?.last_name?.trim() || ''

  const initials = (
    firstName.charAt(0) +
    lastName.charAt(0)
  ).toUpperCase()

  return (
    initials ||
    profile?.username?.slice(0, 2).toUpperCase() ||
    'R'
  )

}


// ==========================================
// Format Joining Date
// ==========================================

function formatJoiningDate(value) {

  if (!value) return 'Not available'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {

    return 'Not available'

  }

  return new Intl.DateTimeFormat(
    'en-IN',
    {
      month: 'long',
      year: 'numeric',
    }
  ).format(date)

}


// ==========================================
// Recruiter Profile Header
// ==========================================

export default function ProfileHeader({
  profile,
  onEdit,
  isSaving = false,
}) {

  const fullName =
    profile?.full_name ||
    profile?.username ||
    'Recruiter'

  const designation =
    profile?.designation ||
    'Designation not added'

  const companyName =
    profile?.company_details?.name ||
    'No company associated'

  const isVerified =
    profile?.is_verified === true


  return (

    <section
      className="
        relative isolate overflow-hidden
        rounded-3xl
        bg-gradient-to-br
        from-slate-950 via-indigo-950
        to-violet-800
        p-6 text-white
        shadow-xl shadow-indigo-950/10
        sm:p-8 lg:p-10
      "
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-24 -top-24
          h-72 w-72 rounded-full
          bg-violet-500/20 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-32 left-1/3
          h-72 w-72 rounded-full
          bg-indigo-400/20 blur-3xl
        "
      />


      {/* Header Label */}

      <div
        className="
          relative mb-7 flex flex-wrap
          items-center justify-between gap-4
        "
      >

        <div
          className="
            inline-flex items-center gap-2
            rounded-full border border-white/15
            bg-white/10 px-3 py-1.5
            text-xs font-semibold
            uppercase tracking-wider
            text-indigo-100
          "
        >

          <UserRound size={14} />

          Recruiter Profile

        </div>


        {/* Verification Badge */}

        <div
          className={`
            inline-flex items-center gap-2
            rounded-full border px-3 py-1.5
            text-xs font-semibold

            ${
              isVerified
                ? 'border-emerald-400/30 bg-emerald-400/15 text-emerald-200'
                : 'border-amber-400/30 bg-amber-400/15 text-amber-200'
            }
          `}
        >

          {
            isVerified
              ? <BadgeCheck size={16} />
              : <ShieldAlert size={16} />
          }

          {
            isVerified
              ? 'Verified Recruiter'
              : 'Not Verified'
          }

        </div>

      </div>


      {/* Main Profile Content */}

      <div
        className="
          relative flex flex-col gap-6
          lg:flex-row lg:items-center
          lg:justify-between
        "
      >

        <div
          className="
            flex min-w-0 flex-col gap-5
            sm:flex-row sm:items-center
          "
        >

          {/* Profile Avatar */}

          <div className="relative shrink-0">

            <div
              className="
                flex h-24 w-24
                items-center justify-center
                rounded-3xl
                border border-white/20
                bg-gradient-to-br
                from-indigo-400 to-violet-600
                text-3xl font-bold
                shadow-lg shadow-black/20
                sm:h-28 sm:w-28
                sm:text-4xl
              "
              aria-label={`${fullName} avatar`}
            >

              {getInitials(profile)}

            </div>

            {
              isVerified && (

                <div
                  className="
                    absolute -bottom-2 -right-2
                    flex h-8 w-8
                    items-center justify-center
                    rounded-full
                    border-2 border-indigo-950
                    bg-emerald-500
                  "
                >

                  <BadgeCheck size={18} />

                </div>

              )
            }

          </div>


          {/* Recruiter Identity */}

          <div className="min-w-0">

            <p
              className="
                mb-1 text-sm font-medium
                text-indigo-200
              "
            >

              Professional Workspace

            </p>

            <h2
              className="
                break-words text-2xl
                font-bold tracking-tight
                sm:text-3xl lg:text-4xl
              "
            >

              {fullName}

            </h2>

            <div
              className="
                mt-3 flex flex-wrap
                items-center gap-x-5 gap-y-3
                text-sm text-indigo-100
              "
            >

              <span
                className="
                  inline-flex items-center gap-2
                "
              >

                <BriefcaseBusiness
                  size={17}
                  className="shrink-0 text-indigo-300"
                />

                {designation}

              </span>

              <span
                className="
                  inline-flex items-center gap-2
                "
              >

                <Building2
                  size={17}
                  className="shrink-0 text-indigo-300"
                />

                {companyName}

              </span>

            </div>


            {/* Account Joining Date */}

            <div
              className="
                mt-4 inline-flex
                items-center gap-2
                text-xs text-indigo-200
              "
            >

              <CalendarDays size={15} />

              Member since {
                formatJoiningDate(
                  profile?.date_joined
                )
              }

            </div>

          </div>

        </div>


        {/* Edit Profile Button */}

        <button
          type="button"
          onClick={onEdit}
          disabled={isSaving}
          className="
            inline-flex shrink-0
            items-center justify-center gap-2
            rounded-xl bg-white
            px-5 py-3
            text-sm font-semibold
            text-indigo-950
            shadow-lg
            transition-all duration-200
            hover:bg-indigo-50
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-white
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >

          <Pencil size={17} />

          Edit Profile

        </button>

      </div>

    </section>

  )

}
