
import HeroSection from '@/components/home/HeroSection'

import CompanyMarquee from '@/components/home/CompanyMarquee'

import LatestJobs from '@/components/home/LatestJobs'

import JobCategories from '@/components/home/JobCategories'

import ResumeIntelligenceSection from '@/components/home/ResumeIntelligenceSection'

import HowItWorks from '@/components/home/HowItWorks'

import RecruiterSection from '@/components/home/RecruiterSection'

import TestimonialsSection from '@/components/home/TestimonialsSection'

import FAQSection from '@/components/home/FAQSection'


function HomePage() {

  return (

    <div className="bg-white">

      {/* Premium Hero Section */}

      <HeroSection />


      {/* Premium Animated Company Logo Marquee */}

      <CompanyMarquee />


      {/* Latest Job Opportunities */}

      <LatestJobs />


      {/* Explore Job Categories */}

      <JobCategories />


      {/* Premium Resume Intelligence */}

      <ResumeIntelligenceSection />


      {/* How HireSmart Works */}

      <HowItWorks />


      {/* Premium Recruiter Section */}

      <RecruiterSection />


      {/* Premium User Reviews and Testimonials */}

      <TestimonialsSection />


      {/* Frequently Asked Questions */}

      <FAQSection />

    </div>

  )

}

export default HomePage
