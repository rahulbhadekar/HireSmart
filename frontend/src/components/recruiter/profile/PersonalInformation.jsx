
import {
  UserRound,
  Mail,
  AtSign,
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
} from 'lucide-react'


// ==========================================
// Format Account Date
// ==========================================

function formatDate(value) {

  if (!value) return 'Not available'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {

    return 'Not available'

  }

  return new Intl.DateTimeFormat(
    'en-IN',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  ).format(date)

}


// ==========================================
// Reusable Information Field
// ==========================================

function InformationField({
  icon: Icon,
  label,
  value,
  readOnly = false,
}) {

  return (

    <div
      className="
        flex min-w-0 items-start gap-3
        rounded-xl border border-slate-100
        bg-slate-50/70 p-4
      "
    >

      <div
        className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-xl bg-indigo-50
          text-indigo-600
        "
      >

        <Icon size={19} />

      </div>

      <div className="min-w-0 flex-1">

        <div
          className="
            flex flex-wrap items-center
            gap-2
          "
        >

          <p
            className="
              text-xs font-medium
              text-slate-500
            "
          >

            {label}

          </p>

          {
            readOnly && (

              <LockKeyhole
                size={12}
                className="text-slate-400"
                aria-label="Read only field"
              />

            )
          }

        </div>

        <p
          className="
            mt-1 break-words
            text-sm font-semibold
            text-slate-900
          "
        >

          {value || 'Not provided'}

        </p>

      </div>

    </div>

  )

}


// ==========================================
// Personal Information Component
// ==========================================

export default function PersonalInformation({
  profile,
}) {

  const fields = [

    {
      icon: UserRound,
      label: 'First Name',
      value: profile?.first_name,
    },

    {
      icon: UserRound,
      label: 'Last Name',
      value: profile?.last_name,
    },

    {
      icon: AtSign,
      label: 'Username',
      value: profile?.username,
      readOnly: true,
    },

    {
      icon: Mail,
      label: 'Email Address',
      value: profile?.email,
      readOnly: true,
    },

    {
      icon: ShieldCheck,
      label: 'Account Role',
      value:
        profile?.role === 'RECRUITER'
          ? 'Recruiter'
          : profile?.role,
      readOnly: true,
    },

    {
      icon: CalendarDays,
      label: 'Member Since',
      value: formatDate(
        profile?.date_joined
      ),
      readOnly: true,
    },

  ]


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
          mb-6 flex items-start gap-3
        "
      >

        <div
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-indigo-100
            text-indigo-600
          "
        >

          <UserRound size={22} />

        </div>

        <div>

          <h2
            className="
              text-lg font-bold
              text-slate-900
            "
          >

            Personal Information

          </h2>

          <p
            className="
              mt-1 text-sm text-slate-500
            "
          >

            Your personal and account details.

          </p>

        </div>

      </div>


      {/* Personal Information Grid */}

      <div
        className="
          grid grid-cols-1 gap-3
          sm:grid-cols-2
        "
      >

        {
          fields.map((field) => (

            <InformationField
              key={field.label}
              {...field}
            />

          ))
        }

      </div>


      {/* Read Only Information */}

      <div
        className="
          mt-5 flex items-start gap-2
          rounded-xl bg-indigo-50/70
          p-3 text-xs leading-relaxed
          text-indigo-700
        "
      >

        <LockKeyhole
          size={15}
          className="mt-0.5 shrink-0"
        />

        <p>

          Account-related fields are protected
          and cannot be changed from this
          profile page.

        </p>

      </div>

    </section>

  )

}
