
import { Link } from 'react-router-dom'

import {
  Building2,
  Globe,
  MapPin,
  Factory,
  ArrowUpRight,
  FileText,
} from 'lucide-react'


// ==========================================
// Validate External Website URL
// ==========================================

function getSafeWebsite(value) {

  if (!value) return null

  try {

    const url = new URL(value)

    return ['http:', 'https:'].includes(url.protocol)
      ? url.href
      : null

  } catch {

    return null

  }

}


// ==========================================
// Company Information Component
// ==========================================

export default function CompanyInformation({
  profile,
}) {

  const company = profile?.company_details

  const website = getSafeWebsite(company?.website)


  return (

    <section className="
      rounded-2xl border border-slate-200
      bg-white p-5 shadow-sm sm:p-6
    ">

      {/* Section Header */}

      <div className="
        mb-6 flex flex-wrap items-start
        justify-between gap-4
      ">

        <div className="flex items-start gap-3">

          <div className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-blue-100 text-blue-600
          ">

            <Building2 size={22} />

          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">

              Company Information

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              Your associated organization.

            </p>

          </div>

        </div>

        <Link
          to="/recruiter/company"
          className="
            inline-flex items-center gap-2
            rounded-lg border border-slate-200
            px-3 py-2 text-xs font-semibold
            text-indigo-600 transition-colors
            hover:bg-indigo-50
          "
        >

          Manage Company

          <ArrowUpRight size={15} />

        </Link>

      </div>


      {/* Empty Company State */}

      {!company ? (

        <div className="
          rounded-2xl border border-dashed
          border-slate-300 bg-slate-50
          px-5 py-10 text-center
        ">

          <Building2
            size={38}
            className="mx-auto text-slate-400"
          />

          <h3 className="mt-4 font-semibold text-slate-900">

            No Company Associated

          </h3>

          <p className="mt-2 text-sm text-slate-500">

            Your account is not currently associated
            with a company.

          </p>

          <Link
            to="/recruiter/company"
            className="
              mt-5 inline-flex items-center gap-2
              rounded-xl bg-indigo-600 px-4 py-2.5
              text-sm font-semibold text-white
              hover:bg-indigo-700
            "
          >

            Manage Company

            <ArrowUpRight size={16} />

          </Link>

        </div>

      ) : (

        <div className="space-y-5">

          {/* Company Identity */}

          <div className="
            flex items-center gap-4
            rounded-2xl border border-slate-100
            bg-slate-50 p-4
          ">

            <div className="
              flex h-16 w-16 shrink-0
              items-center justify-center
              overflow-hidden rounded-2xl
              border border-slate-200
              bg-white text-blue-600
            ">

              {company.logo ? (

                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="h-full w-full object-contain p-2"
                />

              ) : (

                <Building2 size={30} />

              )}

            </div>

            <div className="min-w-0">

              <h3 className="
                break-words text-lg
                font-bold text-slate-900
              ">

                {company.name}

              </h3>

              <p className="mt-1 text-sm text-slate-500">

                {company.industry || 'Industry not specified'}

              </p>

            </div>

          </div>


          {/* Company Details */}

          <div className="grid gap-3 sm:grid-cols-2">

            <div className="
              flex items-start gap-3 rounded-xl
              border border-slate-100 p-4
            ">

              <Factory
                size={20}
                className="shrink-0 text-indigo-600"
              />

              <div className="min-w-0">

                <p className="text-xs text-slate-500">

                  Industry

                </p>

                <p className="
                  mt-1 break-words text-sm
                  font-semibold text-slate-900
                ">

                  {company.industry || 'Not provided'}

                </p>

              </div>

            </div>

            <div className="
              flex items-start gap-3 rounded-xl
              border border-slate-100 p-4
            ">

              <MapPin
                size={20}
                className="shrink-0 text-indigo-600"
              />

              <div className="min-w-0">

                <p className="text-xs text-slate-500">

                  Location

                </p>

                <p className="
                  mt-1 break-words text-sm
                  font-semibold text-slate-900
                ">

                  {company.location || 'Not provided'}

                </p>

              </div>

            </div>

            <div className="
              flex items-start gap-3 rounded-xl
              border border-slate-100 p-4
              sm:col-span-2
            ">

              <Globe
                size={20}
                className="shrink-0 text-indigo-600"
              />

              <div className="min-w-0">

                <p className="text-xs text-slate-500">

                  Company Website

                </p>

                {website ? (

                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-1 inline-flex items-center
                      gap-1 break-all text-sm
                      font-semibold text-indigo-600
                      hover:underline
                    "
                  >

                    {company.website}

                    <ArrowUpRight
                      size={14}
                      className="shrink-0"
                    />

                  </a>

                ) : (

                  <p className="mt-1 text-sm text-slate-600">

                    Not available

                  </p>

                )}

              </div>

            </div>

          </div>


          {/* Company Description */}

          <div className="
            rounded-xl border border-slate-100 p-4
          ">

            <div className="
              mb-3 flex items-center gap-2
              text-sm font-semibold text-slate-900
            ">

              <FileText
                size={18}
                className="text-indigo-600"
              />

              About Company

            </div>

            <p className="
              whitespace-pre-wrap break-words
              text-sm leading-relaxed text-slate-600
            ">

              {company.description ||
                'Company description is not available.'}

            </p>

          </div>

        </div>

      )}

    </section>

  )

}
