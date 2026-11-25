
import {
  UserRoundPlus,
  FileUp,
  ScanText,
  BriefcaseBusiness,
} from 'lucide-react'


export const journeySteps = [

  {
    id: 'create-profile',

    step: '01',

    title: 'Create Your Profile',

    description:
      'Build your professional identity by adding your education, experience, and technical skills.',

    icon: UserRoundPlus,

    iconClassName:
      'bg-violet-100 text-violet-600',

    numberClassName:
      'text-violet-200',

    borderClassName:
      'hover:border-violet-300',

    glowClassName:
      'bg-violet-200/40',

    accentColor: '#7c3aed',

    actionLabel: 'Build Your Profile',

    candidateRoute: '/candidate/profile',

    guestRoute: '/register',
  },

  {
    id: 'upload-resume',

    step: '02',

    title: 'Upload Your Resume',

    description:
      'Add your professional resume to your personal workspace and prepare it for skill analysis.',

    icon: FileUp,

    iconClassName:
      'bg-blue-100 text-blue-600',

    numberClassName:
      'text-blue-200',

    borderClassName:
      'hover:border-blue-300',

    glowClassName:
      'bg-blue-200/40',

    accentColor: '#2563eb',

    actionLabel: 'Manage Resumes',

    candidateRoute: '/candidate/resumes',

    guestRoute: '/register',
  },

  {
    id: 'discover-insights',

    step: '03',

    title: 'Discover Your Insights',

    description:
      'Understand your technical strengths, compare job requirements, and identify skills to improve.',

    icon: ScanText,

    iconClassName:
      'bg-orange-100 text-orange-600',

    numberClassName:
      'text-orange-200',

    borderClassName:
      'hover:border-orange-300',

    glowClassName:
      'bg-orange-200/40',

    accentColor: '#ea580c',

    actionLabel: 'Explore Resume Insights',

    candidateRoute: '/candidate/resume-analysis',

    guestRoute: '/#resume-intelligence',
  },

  {
    id: 'find-jobs',

    step: '04',

    title: 'Find & Apply for Jobs',

    description:
      'Discover relevant job opportunities, explore their requirements, and apply for suitable roles.',

    icon: BriefcaseBusiness,

    iconClassName:
      'bg-emerald-100 text-emerald-600',

    numberClassName:
      'text-emerald-200',

    borderClassName:
      'hover:border-emerald-300',

    glowClassName:
      'bg-emerald-200/40',

    accentColor: '#059669',

    actionLabel: 'Explore Jobs',

    candidateRoute: '/jobs',

    guestRoute: '/jobs',
  },

]
