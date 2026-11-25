
import {
  BriefcaseBusiness,
  ClipboardList,
  Building2,
  UsersRound,
} from 'lucide-react'


export const recruitmentFeatures = [

  {
    id: 'job-posting',

    title: 'Smart Job Posting',

    description:
      'Create professional job listings with detailed requirements, technical skills, salary ranges, and work preferences.',

    icon: BriefcaseBusiness,

    iconClassName:
      'bg-violet-100 text-violet-600',

    activeClassName:
      'border-violet-300 bg-violet-50/80',

    borderClassName:
      'hover:border-violet-300',

    glowClassName:
      'bg-violet-200/40',

    accentColor: '#7c3aed',

    actionLabel: 'Post a Job',

    recruiterRoute: '/recruiter/post-job',
  },

  {
    id: 'application-management',

    title: 'Application Management',

    description:
      'Organize incoming applications, review candidate information, and manage application statuses from one workspace.',

    icon: ClipboardList,

    iconClassName:
      'bg-blue-100 text-blue-600',

    activeClassName:
      'border-blue-300 bg-blue-50/80',

    borderClassName:
      'hover:border-blue-300',

    glowClassName:
      'bg-blue-200/40',

    accentColor: '#2563eb',

    actionLabel: 'Manage Applications',

    recruiterRoute: '/recruiter/applications',
  },

  {
    id: 'company-profile',

    title: 'Company Profiles',

    description:
      'Build a professional company presence by showcasing your organization, business information, and career opportunities.',

    icon: Building2,

    iconClassName:
      'bg-emerald-100 text-emerald-600',

    activeClassName:
      'border-emerald-300 bg-emerald-50/80',

    borderClassName:
      'hover:border-emerald-300',

    glowClassName:
      'bg-emerald-200/40',

    accentColor: '#059669',

    actionLabel: 'Manage Company Profile',

    recruiterRoute: '/recruiter/company',
  },

  {
    id: 'candidate-evaluation',

    title: 'Candidate Evaluation',

    description:
      'Review candidate profiles, relevant technical skills, and application information to support informed hiring decisions.',

    icon: UsersRound,

    iconClassName:
      'bg-orange-100 text-orange-600',

    activeClassName:
      'border-orange-300 bg-orange-50/80',

    borderClassName:
      'hover:border-orange-300',

    glowClassName:
      'bg-orange-200/40',

    accentColor: '#ea580c',

    actionLabel: 'Review Candidates',

    recruiterRoute: '/recruiter/applications',
  },

]


export const DEFAULT_RECRUITMENT_FEATURE = 'job-posting'
