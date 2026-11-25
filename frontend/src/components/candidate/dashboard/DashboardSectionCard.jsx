
export default function DashboardSectionCard({
  title,
  description,
  icon: Icon,
  action,
  children,
  className = '',
}) {

  return (

    <section
      className={`
        min-w-0 rounded-2xl
        border border-slate-200
        bg-white p-5 shadow-sm
        sm:p-6
        ${className}
      `}
    >

      {/* Section Header */}

      <div className="
        mb-6 flex flex-wrap
        items-start justify-between
        gap-3
      ">

        <div className="
          flex min-w-0
          items-start gap-3
        ">

          {Icon && (

            <div className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-xl bg-violet-50
              text-violet-600
            ">

              <Icon
                size={22}
                aria-hidden="true"
              />

            </div>

          )}

          <div className="min-w-0">

            <h2 className="
              text-lg font-semibold
              tracking-tight text-slate-900
            ">

              {title}

            </h2>

            {description && (

              <p className="
                mt-1 text-xs leading-relaxed
                text-slate-500
              ">

                {description}

              </p>

            )}

          </div>

        </div>

        {action && (

          <div className="shrink-0">

            {action}

          </div>

        )}

      </div>


      {/* Section Content */}

      {children}

    </section>

  )

}
