
import {
  BadgeCheck,
  ShieldAlert,
  ShieldCheck,
  LockKeyhole,
  Info,
} from 'lucide-react'


// ==========================================
// Recruiter Verification Status
// ==========================================

export default function VerificationStatus({
  profile,
}) {

  const isVerified =
    profile?.is_verified === true


  return (

    <section className="
      rounded-2xl border border-slate-200
      bg-white p-5 shadow-sm sm:p-6
    ">

      {/* Section Header */}

      <div className="mb-5 flex items-start gap-3">

        <div className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-xl bg-indigo-100
          text-indigo-600
        ">

          <ShieldCheck size={22} />

        </div>

        <div>

          <h2 className="text-lg font-bold text-slate-900">

            Account Verification

          </h2>

          <p className="mt-1 text-sm text-slate-500">

            Your recruiter account trust status.

          </p>

        </div>

      </div>


      {/* Verification Status Card */}

      <div className={`
        rounded-2xl border p-5

        ${
          isVerified
            ? 'border-emerald-200 bg-emerald-50'
            : 'border-amber-200 bg-amber-50'
        }
      `}>

        <div className="flex items-start gap-4">

          <div className={`
            flex h-12 w-12 shrink-0
            items-center justify-center rounded-xl

            ${
              isVerified
                ? 'bg-emerald-100 text-emerald-600'
                : 'bg-amber-100 text-amber-600'
            }
          `}>

            {isVerified
              ? <BadgeCheck size={26} />
              : <ShieldAlert size={26} />}

          </div>

          <div className="min-w-0">

            <h3 className={`
              font-bold

              ${
                isVerified
                  ? 'text-emerald-800'
                  : 'text-amber-800'
              }
            `}>

              {isVerified
                ? 'Verified Recruiter'
                : 'Account Not Verified'}

            </h3>

            <p className={`
              mt-2 text-sm leading-relaxed

              ${
                isVerified
                  ? 'text-emerald-700'
                  : 'text-amber-700'
              }
            `}>

              {isVerified

                ? 'Your recruiter account has been verified.'

                : 'Your recruiter account is currently unverified. Verification is managed by the HireSmart administration.'

              }

            </p>

          </div>

        </div>

      </div>


      {/* Verification Information */}

      <div className="mt-5 space-y-3">

        <div className="
          flex items-start gap-3 rounded-xl
          bg-slate-50 p-3
        ">

          <LockKeyhole
            size={17}
            className="mt-0.5 shrink-0 text-slate-500"
          />

          <p className="
            text-xs leading-relaxed text-slate-600
          ">

            Verification status is protected and
            cannot be modified by recruiters.

          </p>

        </div>

        <div className="
          flex items-start gap-3 rounded-xl
          bg-indigo-50 p-3
        ">

          <Info
            size={17}
            className="mt-0.5 shrink-0 text-indigo-600"
          />

          <p className="
            text-xs leading-relaxed text-indigo-700
          ">

            Keep your personal and company information
            accurate and up to date.

          </p>

        </div>

      </div>

    </section>

  )

}
