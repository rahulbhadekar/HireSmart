
import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  faqCategories,
  faqQuestions,
} from './faqData'


// Calculate Question Count for Each Category

const categoryCounts = {

  all: faqQuestions.length,

  ...faqQuestions.reduce((counts, item) => {

    counts[item.category] =
      (counts[item.category] ?? 0) + 1

    return counts

  }, {}),

}


// Reusable FAQ Category Filter

function FAQCategoryFilter({
  activeCategory,
  onCategoryChange,
}) {

  const reduceMotion = useReducedMotion()


  return (

    <div

      role="group"

      aria-label="Filter frequently asked questions"

      className="
        flex flex-wrap items-center
        justify-center gap-2.5
        sm:gap-3
      "

    >

      {faqCategories.map((category) => {

        const CategoryIcon = category.icon

        const isActive =
          activeCategory === category.id

        const questionCount =
          categoryCounts[category.id] ?? 0


        return (

          <motion.button

            key={category.id}

            type="button"

            aria-pressed={isActive}

            aria-controls="faq-question-list"

            onClick={() =>
              onCategoryChange(category.id)
            }

            whileHover={
              reduceMotion
                ? undefined
                : { y: -2 }
            }

            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.97 }
            }

            transition={{
              duration: reduceMotion ? 0 : 0.2,
            }}

            className={`
              group inline-flex cursor-pointer
              items-center justify-center gap-2
              rounded-xl border
              px-3 py-2.5
              text-xs font-semibold
              sm:px-4 sm:py-3 sm:text-sm

              transition-[background-color,border-color,color,box-shadow]
              duration-200

              motion-reduce:transition-none

              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-violet-600

              ${
                isActive
                  ? `
                    border-violet-600
                    bg-linear-to-r
                    from-violet-600 to-indigo-600
                    text-white shadow-md
                    shadow-violet-200/70
                  `
                  : `
                    border-slate-200
                    bg-white text-slate-600
                    shadow-sm
                    hover:border-violet-200
                    hover:bg-violet-50
                    hover:text-violet-700
                  `
              }
            `}

          >

            {/* Category Icon */}

            <CategoryIcon

              size={17}

              strokeWidth={1.9}

              aria-hidden="true"

              className={`
                shrink-0

                ${
                  isActive
                    ? 'text-white'
                    : 'text-violet-600'
                }
              `}

            />


            {/* Category Label */}

            <span>

              {category.label}

            </span>


            {/* Dynamic Question Counter */}

            <span className={`
              inline-flex min-w-6
              shrink-0 items-center
              justify-center rounded-full
              px-1.5 py-0.5
              text-xs font-bold
              tabular-nums

              ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-violet-100 text-violet-700'
              }
            `}>

              {questionCount}

            </span>

          </motion.button>

        )

      })}

    </div>

  )

}


export default FAQCategoryFilter
