
// HireSmart Testimonials Configuration

const PROFILE_IMAGE_BASE_PATH =
  `${import.meta.env.BASE_URL}images/testimonials`


// Static demonstration testimonials

export const testimonialData = [

  {
    id: 'testimonial-01',

    name: 'Sample Candidate 01',

    designation: 'Java Developer',

    role: 'CANDIDATE',

    image: `${PROFILE_IMAGE_BASE_PATH}/candidate-01.svg`,

    initials: 'C1',

    rating: 5,

    review:
      'A dedicated workspace for managing my profile, resumes and job applications would make my job search more organized.',

    accentColor: '#7C3AED',

    avatarClassName: 'bg-violet-100 text-violet-700',

    isSample: true,

    isVerified: false,

    consentToPublish: false,
  },

  {
    id: 'testimonial-02',

    name: 'Sample Candidate 02',

    designation: 'Frontend Developer',

    role: 'CANDIDATE',

    image: `${PROFILE_IMAGE_BASE_PATH}/candidate-02.svg`,

    initials: 'C2',

    rating: 5,

    review:
      'The resume analysis and skill gap features demonstrate a useful way to understand job requirements.',

    accentColor: '#2563EB',

    avatarClassName: 'bg-blue-100 text-blue-700',

    isSample: true,

    isVerified: false,

    consentToPublish: false,
  },

  {
    id: 'testimonial-03',

    name: 'Sample Recruiter 01',

    designation: 'HR Recruiter',

    role: 'RECRUITER',

    image: `${PROFILE_IMAGE_BASE_PATH}/recruiter-01.svg`,

    initials: 'R1',

    rating: 4,

    review:
      'A structured recruitment dashboard would help simplify job posting and application management.',

    accentColor: '#059669',

    avatarClassName: 'bg-emerald-100 text-emerald-700',

    isSample: true,

    isVerified: false,

    consentToPublish: false,
  },

  {
    id: 'testimonial-04',

    name: 'Sample Candidate 03',

    designation: 'Computer Science Graduate',

    role: 'CANDIDATE',

    image: `${PROFILE_IMAGE_BASE_PATH}/candidate-03.svg`,

    initials: 'C3',

    rating: 5,

    review:
      'Having career opportunities and resume improvement suggestions in one platform would be helpful for fresh graduates.',

    accentColor: '#DB2777',

    avatarClassName: 'bg-pink-100 text-pink-700',

    isSample: true,

    isVerified: false,

    consentToPublish: false,
  },

]


// Review card configuration

export const TESTIMONIAL_CARD_CONFIG = {

  maxRating: 5,

  avatarSize: 56,

  mobileAvatarSize: 48,

  showRating: true,

  showDesignation: true,

  showRole: true,

  showQuoteIcon: true,

  hoverLift: 6,

  animationDuration: 0.35,

  respectReducedMotion: true,

}


// Testimonials section configuration

export const TESTIMONIAL_SECTION_CONFIG = {

  maxVisibleReviews: 4,

  allowSampleReviews: import.meta.env.DEV,

  animationDuration: 0.5,

  staggerDelay: 0.1,

}


// Testimonials section content

export const TESTIMONIAL_SECTION_CONTENT = {

  badge: 'USER EXPERIENCES',

  title: 'Real experiences.',

  highlightedTitle: 'Meaningful journeys.',

  description:
    'Discover experiences shared by candidates and recruiters using HireSmart.',

  sampleTitle: 'Designed around your journey.',

  sampleDescription:
    'Preview how candidate and recruiter feedback will appear on HireSmart.',

  sampleNotice:
    'Illustrative testimonials for development preview only.',

  emptyTitle: 'Community experiences coming soon.',

  emptyDescription:
    'Genuine feedback from our community will appear here as HireSmart grows.',

}


// Return eligible testimonials

export function getVisibleTestimonials() {

  const eligibleReviews = testimonialData.filter((review) => {

    if (review.isSample) {

      return TESTIMONIAL_SECTION_CONFIG.allowSampleReviews

    }

    return (
      review.isVerified &&
      review.consentToPublish
    )

  })

  return eligibleReviews.slice(
    0,
    TESTIMONIAL_SECTION_CONFIG.maxVisibleReviews
  )

}
