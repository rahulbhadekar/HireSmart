
import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  MessageSquareQuote,
  MessageCircle,
} from 'lucide-react'

import AnimatedSection from '@/components/ui/AnimatedSection'

import TestimonialCard from './testimonials/TestimonialCard'

import {
  getVisibleTestimonials,
  TESTIMONIAL_SECTION_CONFIG,
  TESTIMONIAL_SECTION_CONTENT,
} from './testimonials/testimonialData'


function TestimonialsSection() {

  const shouldReduceMotion = useReducedMotion()

  const testimonials = getVisibleTestimonials()

  const content = TESTIMONIAL_SECTION_CONTENT

  const config = TESTIMONIAL_SECTION_CONFIG


  // Check available review content

  const hasTestimonials = testimonials.length > 0

  const hasSampleReviews = testimonials.some(
    (testimonial) => testimonial.isSample
  )


  // Dynamic section heading

  const sectionTitle = !hasTestimonials
    ? content.emptyTitle
    : hasSampleReviews
      ? 'Designed around'
      : content.title


  const highlightedTitle = !hasTestimonials
    ? ''
    : hasSampleReviews
      ? 'your journey.'
      : content.highlightedTitle


  const sectionDescription = !hasTestimonials
    ? content.emptyDescription
    : hasSampleReviews
      ? content.sampleDescription
      : content.description


  // Staggered container animation

  const containerVariants = {

    hidden: {},

    visible: {

      transition: {

        staggerChildren: shouldReduceMotion
          ? 0
          : config.staggerDelay,

      },

    },

  }


  // Individual testimonial animation

  const cardVariants = {

    hidden: {

      opacity: shouldReduceMotion ? 1 : 0,

      y: shouldReduceMotion ? 0 : 24,

    },

    visible: {

      opacity: 1,

      y: 0,

      transition: {

        duration: shouldReduceMotion
          ? 0
          : config.animationDuration,

        ease: [0.22, 1, 0.36, 1],

      },

    },

  }


  return (

    <section

      id="testimonials"

      aria-labelledby="testimonials-heading"

      className="
        relative
        isolate
        overflow-hidden
        scroll-mt-24
        border-y
        border-violet-100/60
        bg-linear-to-b
        from-white
        via-violet-50/40
        to-white
        py-16
        sm:py-20
        lg:py-24
      "

    >

      {/* Decorative background effects */}

      <div

        aria-hidden="true"

        className="
          pointer-events-none
          absolute
          -left-40
          top-10
          -z-10
          h-96
          w-96
          rounded-full
          bg-violet-100/50
          blur-3xl
        "

      />

      <div

        aria-hidden="true"

        className="
          pointer-events-none
          absolute
          -right-40
          bottom-0
          -z-10
          h-96
          w-96
          rounded-full
          bg-indigo-100/40
          blur-3xl
        "

      />


      <div
        className="
          mx-auto
          max-w-350
          px-4
          sm:px-6
          lg:px-8
        "
      >

        {/* Section heading */}

        <AnimatedSection

          className="
            mx-auto
            max-w-3xl
            text-center
          "

        >

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-violet-200
              bg-violet-50
              px-4
              py-2
              text-[10px]
              font-semibold
              tracking-wider
              text-violet-700
              sm:text-xs
            "
          >

            <MessageSquareQuote

              size={15}

              aria-hidden="true"

            />

            {content.badge}

          </div>


          <h2

            id="testimonials-heading"

            className="
              mt-5
              text-2xl
              font-bold
              tracking-tight
              text-slate-900
              sm:text-3xl
              lg:text-4xl
            "

          >

            {sectionTitle}

            {highlightedTitle && (

              <>

                {' '}

                <span
                  className="
                    bg-linear-to-r
                    from-violet-600
                    to-indigo-600
                    bg-clip-text
                    text-transparent
                  "
                >

                  {highlightedTitle}

                </span>

              </>

            )}

          </h2>


          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              text-sm
              leading-relaxed
              text-slate-500
              sm:text-base
            "
          >

            {sectionDescription}

          </p>

        </AnimatedSection>


        {/* Responsive testimonial cards */}

        {hasTestimonials ? (

          <>

            <motion.div

              variants={containerVariants}

              initial={
                shouldReduceMotion
                  ? false
                  : 'hidden'
              }

              whileInView="visible"

              viewport={{
                once: true,
                amount: 0.1,
              }}

              className="
                mt-9
                grid
                grid-cols-1
                auto-rows-fr
                gap-5
                sm:mt-12
                sm:grid-cols-2
                sm:gap-6
                lg:grid-cols-4
                lg:gap-5
              "

            >

              {testimonials.map((testimonial) => (

                <motion.div

                  key={testimonial.id}

                  variants={cardVariants}

                  className="
                    h-full
                    min-w-0
                  "

                >

                  <TestimonialCard

                    testimonial={testimonial}

                  />

                </motion.div>

              ))}

            </motion.div>


            {/* Sample content disclosure */}

            {hasSampleReviews && (

              <p
                className="
                  mt-6
                  text-center
                  text-[11px]
                  leading-relaxed
                  text-slate-500
                  sm:text-xs
                "
              >

                {content.sampleNotice}

              </p>

            )}

          </>

        ) : (

          /* Production empty state */

          <AnimatedSection

            delay={0.1}

            className="
              mx-auto
              mt-9
              max-w-xl
              rounded-2xl
              border
              border-violet-100
              bg-white
              p-8
              text-center
              shadow-sm
              sm:mt-12
            "

          >

            <div
              className="
                mx-auto
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-violet-50
                text-violet-600
              "
            >

              <MessageCircle

                size={30}

                strokeWidth={1.7}

                aria-hidden="true"

              />

            </div>


            <h3
              className="
                mt-5
                text-lg
                font-semibold
                text-slate-900
              "
            >

              Every journey has a story.

            </h3>


            <p
              className="
                mx-auto
                mt-2
                max-w-sm
                text-sm
                leading-relaxed
                text-slate-500
              "
            >

              This space is reserved for genuine
              feedback from the HireSmart community.

            </p>

          </AnimatedSection>

        )}

      </div>

    </section>

  )

}

export default TestimonialsSection
