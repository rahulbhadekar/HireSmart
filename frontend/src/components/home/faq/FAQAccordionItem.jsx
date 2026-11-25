
import { useId } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  CircleHelp,
  Plus,
  Minus,
} from 'lucide-react'

import { faqCategories } from './faqData'


// Reusable FAQ Accordion Component

function FAQAccordionItem({
  item,
  isOpen = false,
  onToggle,
  index = 0,
}) {

  const reduceMotion = useReducedMotion()

  const uniqueId = useId()


  // Accessible Element IDs

  const buttonId = `${uniqueId}-question`

  const panelId = `${uniqueId}-answer`


  // Find Question Category

  const category = faqCategories.find(
    (categoryItem) =>
      categoryItem.id === item.category
  )


  const CategoryIcon =
    category?.icon ?? CircleHelp


  return (

    <motion.article

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 12 }
      }

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
        amount: 0.1,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.4,

        delay: reduceMotion
          ? 0
          : Math.min(index * 0.04, 0.2),

        ease: 'easeOut',
      }}

      className={`
        group relative isolate
        overflow-hidden rounded-2xl
        border bg-white

        transition-[border-color,box-shadow]
        duration-300

        motion-reduce:transition-none

        ${
          isOpen
            ? `
              border-violet-300
              shadow-md shadow-violet-100/60
            `
            : `
              border-slate-200
              shadow-sm
              hover:border-violet-200
              hover:shadow-md
            `
        }
      `}

    >

      {/* Animated Left Accent Line */}

      <motion.div

        aria-hidden="true"

        initial={false}

        animate={{
          opacity: isOpen ? 1 : 0,
          scaleY: isOpen ? 1 : 0,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.25,
        }}

        className="
          pointer-events-none absolute
          bottom-0 left-0 top-0
          w-1 origin-top
          bg-linear-to-b
          from-violet-500 to-indigo-600
        "

      />


      {/* Accessible Question Heading */}

      <h3>

        <button

          id={buttonId}

          type="button"

          aria-expanded={isOpen}

          aria-controls={panelId}

          onClick={() => onToggle(item.id)}

          className="
            flex w-full cursor-pointer
            items-center gap-3
            rounded-2xl p-4
            text-left sm:gap-4 sm:p-5

            focus-visible:outline-2
            focus-visible:-outline-offset-2
            focus-visible:outline-violet-600
          "

        >

          {/* Question Icon */}

          <motion.span

            animate={
              reduceMotion
                ? { scale: 1 }
                : { scale: isOpen ? 1.05 : 1 }
            }

            transition={{
              duration: reduceMotion ? 0 : 0.2,
            }}

            className={`
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl sm:h-12 sm:w-12

              transition-colors duration-300
              motion-reduce:transition-none

              ${
                isOpen
                  ? 'bg-violet-100 text-violet-600'
                  : `
                    bg-slate-100 text-slate-500
                    group-hover:bg-violet-50
                    group-hover:text-violet-600
                  `
              }
            `}

          >

            <CircleHelp

              size={22}

              strokeWidth={1.8}

              aria-hidden="true"

            />

          </motion.span>


          {/* Question Text */}

          <span className={`
            min-w-0 flex-1 break-words
            text-sm font-semibold
            leading-relaxed sm:text-base

            transition-colors duration-200
            motion-reduce:transition-none

            ${
              isOpen
                ? 'text-violet-700'
                : `
                  text-slate-900
                  group-hover:text-violet-700
                `
            }
          `}>

            {item.question}

          </span>


          {/* Animated Plus / Minus Icon */}

          <span

            aria-hidden="true"

            className={`
              relative flex h-8 w-8
              shrink-0 items-center
              justify-center rounded-full
              sm:h-9 sm:w-9

              transition-colors duration-300
              motion-reduce:transition-none

              ${
                isOpen
                  ? 'bg-violet-100 text-violet-600'
                  : `
                    bg-slate-50 text-slate-500
                    group-hover:bg-violet-50
                    group-hover:text-violet-600
                  `
              }
            `}

          >

            <AnimatePresence

              initial={false}

              mode="wait"

            >

              <motion.span

                key={isOpen ? 'minus' : 'plus'}

                initial={{
                  opacity: 0,

                  rotate: reduceMotion
                    ? 0
                    : -90,

                  scale: reduceMotion
                    ? 1
                    : 0.8,
                }}

                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}

                exit={{
                  opacity: 0,

                  rotate: reduceMotion
                    ? 0
                    : 90,

                  scale: reduceMotion
                    ? 1
                    : 0.8,
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}

                className="absolute inset-0 flex items-center justify-center"

              >

                {
                  isOpen
                    ? <Minus size={19} />
                    : <Plus size={19} />
                }

              </motion.span>

            </AnimatePresence>

          </span>

        </button>

      </h3>


      {/* Accessible Answer Container */}

      <div

        id={panelId}

        aria-labelledby={buttonId}

        aria-hidden={!isOpen}

      >

        <AnimatePresence initial={false}>

          {isOpen && (

            <motion.div

              key="answer"

              initial={{
                height: 0,
                opacity: 0,
              }}

              animate={{
                height: 'auto',
                opacity: 1,
              }}

              exit={{
                height: 0,
                opacity: 0,
              }}

              transition={{
                height: {
                  duration: reduceMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                },

                opacity: {
                  duration: reduceMotion ? 0 : 0.2,
                },
              }}

              className="overflow-hidden"

            >

              <div className="
                px-4 pb-5
                sm:px-5 sm:pb-6
              ">

                {/* Answer Divider */}

                <div className="
                  mb-4 h-px w-full
                  bg-linear-to-r
                  from-violet-200
                  via-slate-200
                  to-transparent
                " />


                {/* Answer Content */}

                <motion.div

                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: -5 }
                  }

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    duration: reduceMotion ? 0 : 0.25,

                    delay: reduceMotion ? 0 : 0.05,
                  }}

                >

                  <p className="
                    wrap-break-word
                    text-sm leading-7
                    text-slate-600
                    sm:text-base
                  ">

                    {item.answer}

                  </p>


                  {/* Question Category Badge */}

                  {category && (

                    <div className="mt-4">

                      <span className="
                        inline-flex items-center
                        gap-1.5 rounded-lg
                        border border-violet-100
                        bg-violet-50
                        px-3 py-1.5
                        text-xs font-medium
                        text-violet-700
                      ">

                        <CategoryIcon

                          size={14}

                          aria-hidden="true"

                        />

                        {category.label}

                      </span>

                    </div>

                  )}

                </motion.div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

    </motion.article>

  )

}


export default FAQAccordionItem
