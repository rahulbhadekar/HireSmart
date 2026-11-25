
import {
  ScanText,
  Target,
  ChartNoAxesColumnIncreasing,
  BriefcaseBusiness,
  FileCheck2,
} from 'lucide-react'


export const intelligenceFeatures = [

  {
    id: 'resume-analysis',

    title: 'Smart Resume Analysis',

    description:
      'Understand your resume structure and discover your technical strengths.',

    icon: ScanText,

    iconClassName:
      'bg-violet-100 text-violet-600',

    activeClassName:
      'border-violet-300 bg-violet-50/80',

    accentColor: '#7c3aed',

    route: '/candidate/resume-analysis',
  },

  {
    id: 'job-match',

    title: 'Job Match Analysis',

    description:
      'Compare your technical skills with specific job requirements.',

    icon: Target,

    iconClassName:
      'bg-blue-100 text-blue-600',

    activeClassName:
      'border-blue-300 bg-blue-50/80',

    accentColor: '#2563eb',

    route: '/candidate/job-match',
  },

  {
    id: 'skill-gap',

    title: 'Skill Gap Detection',

    description:
      'Identify missing skills and focus on relevant learning priorities.',

    icon: ChartNoAxesColumnIncreasing,

    iconClassName:
      'bg-orange-100 text-orange-600',

    activeClassName:
      'border-orange-300 bg-orange-50/80',

    accentColor: '#ea580c',

    route: '/candidate/skill-gap',
  },

  {
    id: 'recommendations',

    title: 'Job Recommendations',

    description:
      'Discover job opportunities that align with your extracted skills.',

    icon: BriefcaseBusiness,

    iconClassName:
      'bg-emerald-100 text-emerald-600',

    activeClassName:
      'border-emerald-300 bg-emerald-50/80',

    accentColor: '#059669',

    route: '/candidate/recommendations',
  },

  {
    id: 'improvements',

    title: 'Resume Improvements',

    description:
      'Get actionable suggestions to strengthen your professional resume.',

    icon: FileCheck2,

    iconClassName:
      'bg-pink-100 text-pink-600',

    activeClassName:
      'border-pink-300 bg-pink-50/80',

    accentColor: '#db2777',

    route: '/candidate/improvements',
  },

]


export const DEFAULT_INTELLIGENCE_FEATURE =
  'resume-analysis'
