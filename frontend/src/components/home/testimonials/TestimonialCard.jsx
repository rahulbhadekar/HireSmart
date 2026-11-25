
import { useState } from 'react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  Star,
  Quote,
  BadgeCheck,
} from 'lucide-react'

import {
  TESTIMONIAL_CARD_CONFIG,
} from './testimonialData'


function TestimonialCard({ testimonial }) {

  const [failedImage, setFailedImage] = useState(null)

  const shouldReduceMotion = useReducedMotion()

  const config = TESTIMONIAL_CARD_CONFIG


  // Normalize rating

  const maxRating = config.maxRating

  const numericRating = Number(testimonial.rating)

  const rating = Number.isFinite(numericRating)
    ? Math.min(
        maxRating,
        Math.max(0, Math.round(numericRating))
      )
    : 0


  // Profile image fallback

  const hasImageError =
    !testimonial.image ||
    failedImage === testimonial.image


  const initials =
    testimonial.initials ||
    testimonial.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase()


  // Display user role

  const roleLabel =
    testimonial.role === 'RECRUITER'
      ? 'Recruiter'
      : testimonial.role === 'CANDIDATE'
        ? 'Candidate'
        : 'Community Member'


  // Verified review status

  const isVerified =
    !testimonial.isSample &&
    testimonial.isVerified &&
    testimonial.consentToPublish


  // Respect accessibility preferences

  const disableMotion =
    config.respectReducedMotion &&
    shouldReduceMotion


  return (

    <motion.article

      whileHover={
        disableMotion
          ? undefined
          : {
              y: -config.hoverLift,
            }
      }

      transition={{
        duration: disableMotion
          ? 0
          : config.animationDuration,

        ease: 'easeOut',
      }}

      className="
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition-shadow
        duration-300
        hover:border-violet-200
        hover:shadow-xl
        hover:shadow-violet-100/60
        sm:p-6
        motion-reduce:transition-none
      "

    >

      {/* Decorative hover accent */}

      <div

        aria-hidden="true"

        className="
          pointer-events-none
          absolute
          -right-12
          -top-12
          h-32
          w-32
          rounded-full
          opacity-0
          blur-3xl
          transition-opacity
          duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "

        style={{
          backgroundColor:
            `${testimonial.accentColor || '#7C3AED'}20`,
        }}

      />


      {/* Star ratings and quotation icon */}

      <div
        className="
          relative
          flex
          items-center
          justify-between
          gap-3
        "
      >

        {config.showRating && (

          <div

            role="img"

            aria-label={`${rating} out of ${maxRating} stars`}

            className="
              flex
              items-center
              gap-1
            "

          >

            {Array.from(
              { length: maxRating },
              (_, index) => (

                <Star

                  key={index}

                  size={17}

                  strokeWidth={1.8}

                  aria-hidden="true"

                  className={
                    index < rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-slate-100 text-slate-300'
                  }

                />

              )
            )}

          </div>

        )}


        {config.showQuoteIcon && (

          <Quote

            size={34}

            strokeWidth={1.5}

            aria-hidden="true"

            className="
              ml-auto
              shrink-0
              fill-violet-50
              text-violet-200
            "

          />

        )}

      </div>


      {/* Review content */}

      <blockquote

        className="
          relative
          mt-5
          mb-6
          grow
          break-words
          text-sm
          leading-relaxed
          text-slate-600
          sm:text-[15px]
        "

      >

        <p>

          &ldquo;{testimonial.review}&rdquo;

        </p>

      </blockquote>


      {/* Reviewer information */}

      <div

        className="
          relative
          flex
          items-center
          gap-3
          border-t
          border-slate-100
          pt-5
        "

      >

        {/* Profile avatar */}

        <div

          className="
            relative
            flex
            h-(--avatar-mobile-size)
            w-(--avatar-mobile-size)
            shrink-0
            items-center
            justify-center
            overflow-hidden
            rounded-full
            bg-slate-100
            ring-2
            ring-white
            shadow-sm
            sm:h-(--avatar-size)
            sm:w-(--avatar-size)
          "

          style={{
            '--avatar-size':
              `${config.avatarSize}px`,

            '--avatar-mobile-size':
              `${config.mobileAvatarSize}px`,
          }}

        >

          {hasImageError ? (

            <div

              aria-hidden="true"

              className={`
                flex
                h-full
                w-full
                items-center
                justify-center
                text-sm
                font-bold
                ${
                  testimonial.avatarClassName ||
                  'bg-violet-100 text-violet-700'
                }
              `}

            >

              {initials}

            </div>

          ) : (

            <img

              src={testimonial.image}

              alt=""

              width={config.avatarSize}

              height={config.avatarSize}

              loading="lazy"

              decoding="async"

              draggable={false}

              onError={() => {
                setFailedImage(testimonial.image)
              }}

              className="
                h-full
                w-full
                select-none
                rounded-full
                object-cover
              "

            />

          )}

        </div>


        {/* Name and professional details */}

        <div className="min-w-0 flex-1">

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-1.5
            "
          >

            <h3
              className="
                break-words
                text-sm
                font-semibold
                text-slate-900
                sm:text-base
              "
            >

              {testimonial.name}

            </h3>


            {isVerified && (

              <BadgeCheck

                size={17}

                role="img"

                aria-label="Verified reviewer"

                className="
                  shrink-0
                  fill-emerald-50
                  text-emerald-600
                "

              />

            )}

          </div>


          {config.showDesignation && (

            <p
              className="
                mt-1
                break-words
                text-xs
                leading-relaxed
                text-slate-500
              "
            >

              {testimonial.designation}

            </p>

          )}


          {config.showRole && (

            <p
              className="
                mt-1
                text-[11px]
                font-medium
                text-violet-600
              "
            >

              {roleLabel}

            </p>

          )}

        </div>

      </div>


      {/* Clearly identify sample reviews */}

      {testimonial.isSample && (

        <div
          className="
            relative
            mt-4
            rounded-lg
            bg-violet-50
            px-3
            py-2
            text-center
            text-[10px]
            font-medium
            text-violet-700
          "
        >

          Illustrative sample review

        </div>

      )}

    </motion.article>

  )

}

export default TestimonialCard
