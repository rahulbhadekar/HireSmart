
import { FileText, Pencil } from 'lucide-react'

export default function ProfileAbout({
  bio,
  onEdit,
}) {
  const hasBio = Boolean(bio?.trim())

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <FileText size={20} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              About
            </h3>

            <p className="text-xs text-slate-500">
              Your professional introduction
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit professional summary"
          title="Edit About"
          className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        >
          <Pencil size={17} />
        </button>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-5">
        {hasBio ? (
          <p className="whitespace-pre-line break-words text-sm leading-7 text-slate-600">
            {bio}
          </p>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-medium text-slate-700">
              Your professional story starts here.
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-500">
              Introduce yourself, highlight your skills,
              describe your projects and share your career
              goals with recruiters.
            </p>

            <button
              type="button"
              onClick={onEdit}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              <Pencil size={15} />
              Add professional summary
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
