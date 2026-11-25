
import {
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
  Pencil,
  Phone,
  UserRound,
} from 'lucide-react'

function DetailItem({
  icon: Icon,
  label,
  value,
  isLink = false,
}) {
  const hasValue =
    value !== null &&
    value !== undefined &&
    String(value).trim() !== ''

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-500">
          {label}
        </p>

        {hasValue && isLink ? (
          <a
            href={`mailto:${value}`}
            className="mt-1 block break-all text-sm font-semibold text-violet-700 hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 break-words text-sm font-semibold text-slate-800">
            {hasValue ? value : 'Not added'}
          </p>
        )}
      </div>
    </div>
  )
}

export default function ProfileDetails({
  profile,
  onEdit,
}) {
  const experience =
    profile.experience_years !== null &&
    profile.experience_years !== undefined &&
    profile.experience_years !== ''
      ? `${profile.experience_years} years`
      : 'Not added'

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Professional Details
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Your education, experience and contact details
          </p>
        </div>

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit professional details"
          title="Edit Details"
          className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        >
          <Pencil size={17} />
        </button>
      </div>

      <div className="mt-5 space-y-5 border-t border-slate-100 pt-5">
        <DetailItem
          icon={GraduationCap}
          label="Education"
          value={profile.education}
        />

        <DetailItem
          icon={BriefcaseBusiness}
          label="Experience"
          value={experience}
        />

        <DetailItem
          icon={MapPin}
          label="Location"
          value={profile.location}
        />

        <DetailItem
          icon={Phone}
          label="Phone Number"
          value={profile.phone}
        />

        <DetailItem
          icon={Mail}
          label="Email Address"
          value={profile.email}
          isLink
        />

        <DetailItem
          icon={UserRound}
          label="Username"
          value={profile.username}
        />
      </div>
    </section>
  )
}
