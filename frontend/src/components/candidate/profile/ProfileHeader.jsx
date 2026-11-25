
import {
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Globe,
  MapPin,
  Pencil,
  UserRound,
} from 'lucide-react'

function getInitials(firstName, lastName) {
  const first = firstName?.trim()?.charAt(0) || ''
  const last = lastName?.trim()?.charAt(0) || ''

  return (first + last).toUpperCase() || 'U'
}

function getSocialLinks(profile) {
  return [
    {
      label: 'LinkedIn',
      href: profile.linkedin_url,
      Icon: Globe,
    },
    {
      label: 'GitHub',
      href: profile.github_url,
      Icon: Code2,
    },
    {
      label: 'Portfolio',
      href: profile.portfolio_url,
      Icon: ExternalLink,
    },
  ].filter(({ href }) => {
    if (!href) return false

    try {
      const url = new URL(href)

      return ['https:', 'http:'].includes(url.protocol)
    } catch {
      return false
    }
  })
}

export default function ProfileHeader({
  profile,
  onEdit,
}) {
  const fullName =
    [profile.first_name, profile.last_name]
      .filter(Boolean)
      .join(' ') ||
    profile.username ||
    'Candidate'

  const socialLinks = getSocialLinks(profile)

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Cover Banner */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-r from-indigo-950 via-violet-700 to-fuchsia-600 sm:h-52">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/15" />
        <div className="absolute right-16 top-10 h-48 w-48 rounded-full border border-white/10" />

        <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
          <BriefcaseBusiness size={15} />
          HireSmart Professional Profile
        </div>
      </div>

      {/* Profile Information */}
      <div className="relative px-5 pb-7 pt-16 sm:px-8 sm:pt-20">
        {/* Avatar */}
        <div className="absolute -top-12 left-5 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-violet-100 text-3xl font-bold text-violet-700 shadow-md sm:left-8 sm:h-28 sm:w-28">
          {getInitials(
            profile.first_name,
            profile.last_name
          )}
        </div>

        {/* Edit Button */}
        <div className="absolute right-5 top-5 sm:right-8">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {fullName}
            </h2>

            <p className="mt-2 text-base font-medium text-slate-600">
              {profile.headline ||
                'Add a professional headline to introduce yourself.'}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              {profile.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={16} />
                  {profile.location}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <UserRound size={16} />
                @{profile.username}
              </span>
            </div>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                  <Icon size={16} />
                  {label}
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
