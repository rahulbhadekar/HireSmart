
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import { COMPANY_LOGO_CONFIG } from './companyData'


function CompanyLogoCard({ company }) {

  const [failedLogo, setFailedLogo] = useState(null)

  const shouldReduceMotion = useReducedMotion()

  const hasImageError =
    !company.logo || failedLogo === company.logo

  const brandColor = company.brandColor || '#7C3AED'

  const initials =
    company.initials || company.name.slice(0, 2).toUpperCase()


  return (

    <motion.div

      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -4,
              scale: 1.05,
            }
      }

      transition={{
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: 'easeOut',
      }}

      className="
        group
        relative
        flex
        shrink-0
        select-none
        items-center
        justify-center
        rounded-2xl
        bg-white
        px-5
        py-4
        motion-safe:transition-shadow
        motion-safe:duration-300
        hover:bg-violet-50/40
        hover:shadow-lg
        hover:shadow-violet-100/60
        sm:px-7
        sm:py-5
      "

      style={{
        '--logo-width': `${COMPANY_LOGO_CONFIG.width}px`,
        '--logo-height': `${COMPANY_LOGO_CONFIG.height}px`,
        '--mobile-logo-width': `${COMPANY_LOGO_CONFIG.mobileWidth}px`,
        '--mobile-logo-height': `${COMPANY_LOGO_CONFIG.mobileHeight}px`,
      }}

    >

      {/* Company logo container */}

      <div
        className="
          relative
          flex
          h-(--mobile-logo-height)
          w-(--mobile-logo-width)
          items-center
          justify-center
          overflow-hidden
          sm:h-(--logo-height)
          sm:w-(--logo-width)
        "
      >

        {!hasImageError ? (

          <img

            src={company.logo}

            alt={company.name}

            width={COMPANY_LOGO_CONFIG.width}

            height={COMPANY_LOGO_CONFIG.height}

            decoding="async"

            draggable={false}

            onError={() => setFailedLogo(company.logo)}

            className="
              block
              h-full
              w-full
              pointer-events-none
            "

            style={{
              objectFit: COMPANY_LOGO_CONFIG.objectFit,
            }}

          />

        ) : (

          /* Fallback for missing or broken company logo */

          <div

            role="img"

            aria-label={company.name}

            className="
              flex
              h-full
              w-full
              items-center
              justify-center
              rounded-xl
              px-4
              text-lg
              font-bold
              tracking-wide
              sm:text-xl
            "

            style={{
              color: brandColor,
              backgroundColor: `${brandColor}15`,
            }}

          >

            {initials}

          </div>

        )}

      </div>

    </motion.div>

  )

}

export default CompanyLogoCard
