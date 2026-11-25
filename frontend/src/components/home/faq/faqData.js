
import {
  LayoutGrid,
  CircleHelp,
  UserRound,
  Building2,
  ScanText,
} from 'lucide-react'


// Default FAQ Configuration

export const DEFAULT_FAQ_CATEGORY = 'all'

export const DEFAULT_FAQ_QUESTION = 'what-is-hiresmart'


// FAQ Categories

export const faqCategories = [

  {
    id: 'all',

    label: 'All Questions',

    icon: LayoutGrid,
  },

  {
    id: 'general',

    label: 'General',

    icon: CircleHelp,
  },

  {
    id: 'candidate',

    label: 'Candidates',

    icon: UserRound,
  },

  {
    id: 'recruiter',

    label: 'Recruiters',

    icon: Building2,
  },

  {
    id: 'resume',

    label: 'Resume Intelligence',

    icon: ScanText,
  },

]


// FAQ Questions and Answers

export const faqQuestions = [

  // ==============================
  // GENERAL QUESTIONS
  // ==============================

  {
    id: 'what-is-hiresmart',

    category: 'general',

    question: 'What is HireSmart?',

    answer:
      'HireSmart is a recruitment platform designed to connect job seekers and employers. It brings together job discovery, professional profiles, resume intelligence, and recruitment management tools in one platform.',
  },

  {
    id: 'create-account',

    category: 'general',

    question: 'How do I create a HireSmart account?',

    answer:
      'Visit the registration page, select either the Candidate or Recruiter role, and provide your required account information. After successful registration, sign in to access your role-specific workspace.',
  },

  {
    id: 'account-roles',

    category: 'general',

    question: 'What is the difference between a Candidate and a Recruiter account?',

    answer:
      'Candidate accounts are designed for job seekers who want to build professional profiles, manage resumes, and discover job opportunities. Recruiter accounts are designed for employers who want to publish jobs, manage applications, and review candidates.',
  },

  {
    id: 'job-selection-guarantee',

    category: 'general',

    question: 'Does HireSmart guarantee job selection?',

    answer:
      'No. HireSmart provides career guidance, resume insights, and recruitment tools to support your job search. Final hiring decisions depend on employers, their requirements, and their recruitment processes.',
  },


  // ==============================
  // CANDIDATE QUESTIONS
  // ==============================

  {
    id: 'find-jobs',

    category: 'candidate',

    question: 'How can I find relevant job opportunities?',

    answer:
      'You can explore the latest job listings on the homepage. The job discovery workspace is designed to support searches based on job titles, keywords, locations, and relevant job requirements.',
  },

  {
    id: 'candidate-profile',

    category: 'candidate',

    question: 'Can I create a professional candidate profile?',

    answer:
      'HireSmart supports candidate profiles designed to organize professional information, educational qualifications, technical skills, and relevant experience.',
  },

  {
    id: 'saved-jobs',

    category: 'candidate',

    question: 'Can I save jobs for later?',

    answer:
      'HireSmart includes saved-job functionality in its backend. The candidate workspace is designed to help you organize interesting opportunities so you can revisit them later.',
  },

  {
    id: 'track-applications',

    category: 'candidate',

    question: 'Can I track my job applications?',

    answer:
      'HireSmart supports job application records and application statuses. The candidate application workspace is designed to help you review submitted applications and follow their current recruitment status.',
  },


  // ==============================
  // RECRUITER QUESTIONS
  // ==============================

  {
    id: 'recruiter-account',

    category: 'recruiter',

    question: 'How can I join HireSmart as a recruiter?',

    answer:
      'Create an account using the Recruiter role on the registration page. After signing in, you can access the recruiter workspace as its features become available.',
  },

  {
    id: 'post-jobs',

    category: 'recruiter',

    question: 'How can recruiters post jobs on HireSmart?',

    answer:
      'HireSmart supports structured job listings with job descriptions, technical skills, salary ranges, experience requirements, employment types, and work modes. Job posting is part of the recruiter workspace.',
  },

  {
    id: 'manage-applications',

    category: 'recruiter',

    question: 'Can recruiters manage incoming applications?',

    answer:
      'HireSmart supports application review and status management. The recruitment workflow is designed to help recruiters review incoming applications and organize their hiring activities.',
  },

  {
    id: 'automatic-hiring',

    category: 'recruiter',

    question: 'Does HireSmart make automatic hiring decisions?',

    answer:
      'No. HireSmart provides structured recruitment information and skill-based insights to support candidate review. Final hiring and rejection decisions remain with the recruiter or employer.',
  },


  // ==============================
  // RESUME INTELLIGENCE QUESTIONS
  // ==============================

  {
    id: 'resume-analysis',

    category: 'resume',

    question: 'How does HireSmart resume analysis work?',

    answer:
      'HireSmart extracts readable text from supported PDF resumes and identifies relevant technical skills using predefined skill dictionaries and rule-based analysis. These results can help users understand their resume content.',
  },

  {
    id: 'resume-format',

    category: 'resume',

    question: 'Which resume file formats are supported?',

    answer:
      'HireSmart currently supports PDF resumes with a maximum upload size of 5 MB. Text-based PDF files are recommended because scanned or image-only documents may not contain extractable text.',
  },

  {
    id: 'job-match-score',

    category: 'resume',

    question: 'What does the job match score mean?',

    answer:
      'The job match score estimates how closely detected resume skills match the required and optional skills of a job listing. It is a rule-based skill comparison, not a certified ATS score or a prediction of hiring success.',
  },

  {
    id: 'skill-gap-detection',

    category: 'resume',

    question: 'What is skill gap detection?',

    answer:
      'Skill gap detection compares identified candidate skills with relevant job requirements to highlight missing skills. These insights can help candidates identify learning priorities and improve their technical preparation.',
  },

  {
    id: 'resume-improvements',

    category: 'resume',

    question: 'Can HireSmart suggest resume improvements?',

    answer:
      'HireSmart can generate rule-based resume improvement suggestions by reviewing available resume sections, detected skills, action verbs, and other measurable content characteristics. These suggestions are guidance rather than professional certification.',
  },

  {
    id: 'resume-privacy',

    category: 'resume',

    question: 'Is my resume displayed publicly on the homepage?',

    answer:
      'No. The public homepage displays illustrative sample data instead of personal resume records. Resume management and analysis endpoints are designed to require authenticated and authorized access.',
  },

]
