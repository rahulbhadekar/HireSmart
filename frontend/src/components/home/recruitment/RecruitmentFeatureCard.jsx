
import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  ChevronRight,
  CheckCircle2,
} from 'lucide-react'


function RecruitmentFeatureCard({
  feature,
  isActive = false,
  onSelect,
}) {
  const reduceMotion = useReducedMotion()

  const FeatureIcon = feature.icon


  return (
    <motion.button

      type="button"

      onClick={() => onSelect(feature.id)}

      aria-pressed={isActive}

      aria-controls="recruitment-preview"


      whileHover={
        reduceMotion
          ? undefined
          : { x: 4 }
      }

      whileTap={
        reduceMotion
          ? undefined
          : { scale: 0.985 }
      }

      transition={{
        duration: reduceMotion ? 0 : 0.2,
        ease: 'easeOut',
      }}


      className={`
        group relative isolate
        flex w-full min-w-0
        items-center gap-3
        overflow-hidden rounded-2xl
        border p-4 text-left
        transition-colors duration-300
        sm:gap-4 sm:p-5

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-violet-600

        ${
          isActive

            ? `${feature.activeClassName} shadow-sm`

            : `border-slate-200 bg-white
               hover:bg-slate-50
               ${feature.borderClassName}`
        }
      `}
    >

      {/* Decorative Background Glow */}
      <div

        aria-hidden="true"

        className={`
          pointer-events-none absolute
          -right-12 -top-12
          -z-10 h-32 w-32
          rounded-full blur-3xl
          transition-opacity duration-300

          ${feature.glowClassName}

          ${
            isActive

              ? 'opacity-100'

              : 'opacity-0 group-hover:opacity-70'
          }
        `}
      />


      {/* Animated Active Selection Indicator */}
      {isActive && (

        <motion.span

          aria-hidden="true"

          initial={
            reduceMotion
              ? false
              : {
                  scaleY: 0,
                  opacity: 0,
                }
          }

          animate={{
            scaleY: 1,
            opacity: 1,
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.25,
            ease: 'easeOut',
          }}

          style={{
            backgroundColor: feature.accentColor,
          }}

          className="
            absolute bottom-3 left-0 top-3
            w-1 rounded-r-full
          "

        />

      )}


      {/* Animated Feature Icon */}
      <motion.span

        animate={{
          scale:
            isActive && !reduceMotion
              ? 1.06
              : 1,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.25,
          ease: 'easeOut',
        }}

        className={`
          flex h-12 w-12 shrink-0
          items-center justify-center
          rounded-xl sm:h-14 sm:w-14

          ${feature.iconClassName}
        `}
      >

        <FeatureIcon

          size={26}

          strokeWidth={1.8}

          aria-hidden="true"

        />

      </motion.span>


      {/* Feature Information */}
      <span className="min-w-0 flex-1">

        <span

          style={
            isActive
              ? { color: feature.accentColor }
              : undefined
          }

          className="
            block text-sm font-bold
            leading-snug text-slate-900
            sm:text-base
          "
        >

          {feature.title}

        </span>


        <span className="
          mt-1.5 block text-xs
          leading-relaxed text-slate-600
          sm:text-sm
        ">

          {feature.description}

        </span>

      </span>


      {/* Animated Selection Icon */}
      <motion.span

        key={isActive ? 'selected' : 'unselected'}

        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                scale: 0.7,
              }
        }

        animate={{
          opacity: 1,
          scale: 1,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.2,
          ease: 'easeOut',
        }}

        className="flex shrink-0 items-center"
      >

        {isActive ? (

          <CheckCircle2

            size={21}

            style={{
              color: feature.accentColor,
            }}

            aria-hidden="true"

          />

        ) : (

          <ChevronRight

            size={20}

            aria-hidden="true"

            className="
              text-slate-400
              transition-transform
              duration-200

              group-hover:text-violet-600
              motion-safe:group-hover:translate-x-1
            "

          />

        )}

      </motion.span>

    </motion.button>
  )
}


export default RecruitmentFeatureCard
