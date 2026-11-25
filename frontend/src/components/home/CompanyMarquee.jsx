
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

import {
  Building2,
  Pause,
  Play,
} from 'lucide-react'

import AnimatedSection from '@/components/ui/AnimatedSection'

import CompanyLogoCard from './companies/CompanyLogoCard'

import {
  companyData,
  COMPANY_MARQUEE_CONFIG,
  COMPANY_SHOWCASE_CONTENT,
} from './companies/companyData'

import './CompanyMarquee.css'


function CompanyMarquee() {

  const sectionRef = useRef(null)

  const [isPaused, setIsPaused] = useState(false)

  const [isInView, setIsInView] = useState(false)

  const shouldReduceMotion = useReducedMotion()

  const isStatic = Boolean(shouldReduceMotion)

  const isAnimationPaused =
    isPaused || !isInView || isStatic


  // Pause animation outside the viewport

  useEffect(() => {

    const section = sectionRef.current

    if (!section) return

    const observer = new IntersectionObserver(

      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },

      {
        threshold: 0,
      }

    )

    observer.observe(section)

    return () => observer.disconnect()

  }, [])


  // Toggle manual pause and resume

  const handleAnimationToggle = () => {

    setIsPaused((previous) => !previous)

  }


  return (

    <section

      ref={sectionRef}

      id="company-showcase"

      aria-labelledby="company-showcase-heading"

      className="
        company-showcase-section
        relative
        isolate
        overflow-hidden
        scroll-mt-24
        border-y
        border-slate-100
        bg-white
        py-10
        sm:py-12
        lg:py-14
      "

    >

      {/* Decorative background glows */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-32
          top-0
          -z-10
          h-64
          w-64
          rounded-full
          bg-violet-100/40
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          bottom-0
          -z-10
          h-64
          w-64
          rounded-full
          bg-indigo-100/40
          blur-3xl
        "
      />


      {/* Section heading */}

      <AnimatedSection
        className="
          mx-auto
          max-w-4xl
          px-4
          text-center
          sm:px-6
          lg:px-8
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

          <Building2
            size={15}
            aria-hidden="true"
          />

          {COMPANY_SHOWCASE_CONTENT.badge}

        </div>


        <h2
          id="company-showcase-heading"
          className="
            mt-4
            text-2xl
            font-bold
            tracking-tight
            text-slate-900
            sm:text-3xl
            lg:text-4xl
          "
        >

          {COMPANY_SHOWCASE_CONTENT.title}{' '}

          <span
            className="
              bg-linear-to-r
              from-violet-600
              to-indigo-600
              bg-clip-text
              text-transparent
            "
          >

            {COMPANY_SHOWCASE_CONTENT.highlightedTitle}

          </span>

        </h2>


        <p
          className="
            mx-auto
            mt-3
            max-w-2xl
            text-sm
            leading-relaxed
            text-slate-500
            sm:text-base
          "
        >

          {COMPANY_SHOWCASE_CONTENT.description}

        </p>

      </AnimatedSection>


      {/* Infinite company logo marquee */}

      <div

        className="
          company-marquee-viewport
          mx-auto
          mt-5
          max-w-[1920px]
          sm:mt-7
          lg:mt-8
        "

        data-static={isStatic}

        data-pause-hover={
          COMPANY_MARQUEE_CONFIG.pauseOnHover
        }

        data-pause-focus={
          COMPANY_MARQUEE_CONFIG.pauseOnFocus
        }

      >

        <div

          className="company-marquee-track"

          data-direction={
            COMPANY_MARQUEE_CONFIG.direction
          }

          data-paused={isAnimationPaused}

          style={{
            '--marquee-duration':
              `${COMPANY_MARQUEE_CONFIG.animationDuration}s`,
          }}

        >

          {/* Original company logo group */}

          <ul
            className="company-marquee-group"
            aria-label="Technology and business company logos"
          >

            {companyData.map((company) => (

              <li
                key={company.id}
                className="company-marquee-item"
              >

                <CompanyLogoCard company={company} />

              </li>

            ))}

          </ul>


          {/* Duplicate group for seamless animation */}

          {!isStatic && (

            <ul
              className="company-marquee-group"
              aria-hidden="true"
            >

              {companyData.map((company) => (

                <li
                  key={`duplicate-${company.id}`}
                  className="company-marquee-item"
                >

                  <CompanyLogoCard company={company} />

                </li>

              ))}

            </ul>

          )}

        </div>

      </div>


      {/* Minimal showcase footer */}

      <div
        className="
          relative
          mx-auto
          mt-1
          grid
          min-h-11
          max-w-350
          grid-cols-[44px_minmax(0,1fr)_44px]
          items-center
          px-4
          sm:px-6
          lg:px-8
        "
      >

        {/* Short company showcase disclaimer */}

        <p
          className="
            col-start-2
            text-center
            text-[11px]
            leading-relaxed
            text-slate-500
            sm:text-xs
          "
        >

          Illustrative brand showcase · No affiliation implied.

        </p>


        {/* Minimal hover-based pause and play control */}

        {COMPANY_MARQUEE_CONFIG.showManualControls &&
          !isStatic && (

            <button

              type="button"

              onClick={handleAnimationToggle}

              data-manually-paused={isPaused}

              aria-label={
                isPaused
                  ? 'Resume company logo animation'
                  : 'Pause company logo animation'
              }

              title={
                isPaused
                  ? 'Resume Animation'
                  : 'Pause Animation'
              }

              className="
                company-marquee-control
                col-start-3
                flex
                h-11
                w-11
                items-center
                justify-center
                justify-self-end
                rounded-full
                text-slate-500
                hover:bg-violet-50
                hover:text-violet-600
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-violet-500
              "

            >

              <span
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-200
                "
              >

                {isPaused ? (

                  <Play
                    size={13}
                    aria-hidden="true"
                  />

                ) : (

                  <Pause
                    size={13}
                    aria-hidden="true"
                  />

                )}

              </span>

            </button>

          )}

      </div>

    </section>

  )

}

export default CompanyMarquee
