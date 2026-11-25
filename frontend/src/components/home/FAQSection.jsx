
import { useState } from 'react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  MessageCircleQuestion,
  ListFilter,
  CircleHelp,
} from 'lucide-react'

import AnimatedSection from '@/components/ui/AnimatedSection'

import FAQCategoryFilter from './faq/FAQCategoryFilter'

import FAQAccordionItem from './faq/FAQAccordionItem'

import FAQSupportCTA from './faq/FAQSupportCTA'

import {
  faqCategories,
  faqQuestions,
  DEFAULT_FAQ_CATEGORY,
  DEFAULT_FAQ_QUESTION,
} from './faq/faqData'


// Main Premium FAQ Section

function FAQSection() {

  const reduceMotion = useReducedMotion()


  // Selected FAQ Category

  const [activeCategory, setActiveCategory] =
    useState(DEFAULT_FAQ_CATEGORY)


  // Currently Expanded Question

  const [openQuestionId, setOpenQuestionId] =
    useState(DEFAULT_FAQ_QUESTION)


  // Filter Questions

  const filteredQuestions =
    activeCategory === 'all'

      ? faqQuestions

      : faqQuestions.filter(
          (item) =>
            item.category === activeCategory
        )


  // Selected Category

  const selectedCategory =
    faqCategories.find(
      (category) =>
        category.id === activeCategory
    ) ?? faqCategories[0]


  const SelectedCategoryIcon =
    selectedCategory.icon


  // Handle Category Selection

  const handleCategoryChange = (categoryId) => {

    if (categoryId === activeCategory) {
      return
    }

    setActiveCategory(categoryId)

    setOpenQuestionId(null)

  }


  // Handle Accordion Toggle

  const handleToggleQuestion = (questionId) => {

    setOpenQuestionId((previousId) =>

      previousId === questionId

        ? null

        : questionId

    )

  }


  return (

    <section

      id="faq"

      aria-labelledby="faq-section-heading"

      className="
        relative isolate overflow-hidden
        scroll-mt-24
        bg-linear-to-b
        from-white via-slate-50/70 to-white
        py-16 sm:py-20 lg:py-24
      "

    >

      {/* Decorative Background Glows */}

      <div

        aria-hidden="true"

        className="
          pointer-events-none absolute
          -left-44 top-20
          h-120 w-120 rounded-full
          bg-violet-100/60 blur-3xl
        "

      />


      <div

        aria-hidden="true"

        className="
          pointer-events-none absolute
          -bottom-48 -right-40
          h-140 w-140 rounded-full
          bg-indigo-100/50 blur-3xl
        "

      />


      {/* Main Section Container */}

      <div className="
        relative mx-auto max-w-350
        px-4 sm:px-6 lg:px-8
      ">

        {/* Premium FAQ Section Header */}

        <AnimatedSection>

          <div className="
            mx-auto max-w-3xl
            text-center
          ">

            <span className="
              inline-flex items-center
              gap-2 rounded-full
              border border-violet-200
              bg-violet-50 px-4 py-2
              text-xs font-semibold
              text-violet-700
            ">

              <MessageCircleQuestion

                size={16}

                aria-hidden="true"

              />

              FREQUENTLY ASKED QUESTIONS

            </span>


            <h2

              id="faq-section-heading"

              className="
                mt-6 text-3xl font-bold
                leading-tight tracking-tight
                text-slate-900
                sm:text-4xl lg:text-5xl
              "

            >

              Have questions?

              <span className="
                mt-1 block
                bg-linear-to-r
                from-violet-600
                via-purple-600
                to-indigo-600
                bg-clip-text text-transparent
              ">

                We've got answers.

              </span>

            </h2>


            <p className="
              mx-auto mt-5 max-w-2xl
              text-sm leading-relaxed
              text-slate-500 sm:text-base
            ">

              Everything you need to know about
              HireSmart, from creating your
              professional profile to exploring
              resume intelligence and recruitment tools.

            </p>

          </div>

        </AnimatedSection>


        {/* Main FAQ Content Container */}

        <div className="
          mx-auto mt-10 max-w-5xl
          sm:mt-12 lg:mt-14
        ">

          {/* Category Filter */}

          <AnimatedSection delay={0.08}>

            <FAQCategoryFilter

              activeCategory={activeCategory}

              onCategoryChange={
                handleCategoryChange
              }

            />

          </AnimatedSection>


          {/* Question Counter */}

          <div className="
            mt-8 flex flex-wrap
            items-center justify-between
            gap-3 border-b
            border-slate-200 pb-4
            sm:mt-10
          ">

            <div className="
              flex items-center gap-2
            ">

              <ListFilter

                size={17}

                className="text-violet-600"

                aria-hidden="true"

              />


              <p

                role="status"

                aria-live="polite"

                aria-atomic="true"

                className="
                  text-xs font-medium
                  text-slate-500 sm:text-sm
                "

              >

                Showing{' '}

                <span className="
                  font-bold text-violet-700
                  tabular-nums
                ">

                  {filteredQuestions.length}

                </span>

                {' '}of{' '}

                {faqQuestions.length}

                {' '}questions

              </p>

            </div>


            {/* Current Category Indicator */}

            <div className="
              inline-flex items-center gap-2
              rounded-lg bg-violet-50
              px-3 py-1.5
              text-xs font-semibold
              text-violet-700
            ">

              <SelectedCategoryIcon

                size={14}

                aria-hidden="true"

              />

              {selectedCategory.label}

            </div>

          </div>


          {/* Filtered FAQ Questions */}

          <div

            id="faq-question-list"

            className="mt-5 sm:mt-6"

          >

            <motion.div

              key={activeCategory}

              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 8 }
              }

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: reduceMotion ? 0 : 0.25,

                ease: 'easeOut',
              }}

              className="space-y-3 sm:space-y-4"

            >

              {filteredQuestions.length > 0 ? (

                filteredQuestions.map(
                  (item, index) => (

                    <FAQAccordionItem

                      key={item.id}

                      item={item}

                      index={index}

                      isOpen={
                        openQuestionId === item.id
                      }

                      onToggle={
                        handleToggleQuestion
                      }

                    />

                  )
                )

              ) : (

                <div className="
                  flex flex-col items-center
                  rounded-2xl border
                  border-dashed border-violet-200
                  bg-white px-6 py-12
                  text-center
                ">

                  <div className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl bg-violet-100
                    text-violet-600
                  ">

                    <CircleHelp

                      size={28}

                      aria-hidden="true"

                    />

                  </div>


                  <h3 className="
                    mt-4 text-lg font-bold
                    text-slate-900
                  ">

                    No questions available

                  </h3>


                  <p className="
                    mt-2 text-sm
                    text-slate-500
                  ">

                    Explore another category
                    or view all frequently
                    asked questions.

                  </p>


                  <button

                    type="button"

                    onClick={() =>
                      handleCategoryChange('all')
                    }

                    className="
                      mt-5 cursor-pointer
                      rounded-xl bg-violet-600
                      px-5 py-3 text-sm
                      font-semibold text-white
                      transition-colors
                      hover:bg-violet-700

                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-violet-600

                      motion-reduce:transition-none
                    "

                  >

                    View All Questions

                  </button>

                </div>

              )}

            </motion.div>

          </div>


          {/* Role-based FAQ Support Panel */}

          <FAQSupportCTA />

        </div>

      </div>

    </section>

  )

}


export default FAQSection
