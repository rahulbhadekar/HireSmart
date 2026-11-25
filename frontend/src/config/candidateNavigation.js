
import {
  LayoutDashboard,
  UserRound,
  BrainCircuit,
  FileText,
  Search,
  Bookmark,
  ClipboardList,
  ScanText,
  Target,
  ChartNoAxesColumnIncreasing,
  Sparkles,
  FileCheck2,
  Bell,
  Settings,
  CircleHelp,
} from 'lucide-react'


// Candidate workspace layout configuration
export const CANDIDATE_LAYOUT_CONFIG = {
  sidebarWidth: 260,
  collapsedSidebarWidth: 80,
  headerHeight: 72,
  mobileBreakpoint: 1024,
  animationDuration: 0.3,
  defaultCollapsed: false,
}


// Candidate workspace navigation groups
export const candidateNavigationGroups = [
  {
    id: 'workspace',
    label: 'Workspace',

    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        path: '/candidate/dashboard',
        icon: LayoutDashboard,
        description: 'Overview of your career activity',
      },

      {
        id: 'profile',
        label: 'My Profile',
        path: '/candidate/profile',
        icon: UserRound,
        description: 'Manage your professional profile',
      },

      {
        id: 'skills',
        label: 'My Skills',
        path: '/candidate/skills',
        icon: BrainCircuit,
        description: 'Manage your technical and professional skills',
      },

      {
        id: 'resumes',
        label: 'My Resumes',
        path: '/candidate/resumes',
        icon: FileText,
        description: 'Upload and manage your resumes',
      },
    ],
  },


  {
    id: 'job-management',
    label: 'Job Management',

    items: [
      {
        id: 'explore-jobs',
        label: 'Explore Jobs',
        path: '/jobs',
        icon: Search,
        description: 'Discover new career opportunities',
        isPublic: true,
      },

      {
        id: 'saved-jobs',
        label: 'Saved Jobs',
        path: '/candidate/saved-jobs',
        icon: Bookmark,
        description: 'Access your bookmarked job opportunities',
      },

      {
        id: 'applications',
        label: 'My Applications',
        path: '/candidate/applications',
        icon: ClipboardList,
        description: 'Track your job applications',
      },
    ],
  },


  {
    id: 'resume-intelligence',
    label: 'Resume Intelligence',

    items: [
      {
        id: 'resume-analysis',
        label: 'Resume Analysis',
        path: '/candidate/resume-analysis',
        icon: ScanText,
        description: 'Analyze your resume and discover strengths',
      },

      {
        id: 'job-match',
        label: 'Job Match',
        path: '/candidate/job-match',
        icon: Target,
        description: 'Compare your resume with job requirements',
      },

      {
        id: 'skill-gap',
        label: 'Skill Gap',
        path: '/candidate/skill-gap',
        icon: ChartNoAxesColumnIncreasing,
        description: 'Identify missing professional skills',
      },

      {
        id: 'recommendations',
        label: 'Recommendations',
        path: '/candidate/recommendations',
        icon: Sparkles,
        description: 'Discover relevant job recommendations',
      },

      {
        id: 'improvements',
        label: 'Resume Improvements',
        path: '/candidate/improvements',
        icon: FileCheck2,
        description: 'Improve your resume with actionable suggestions',
      },
    ],
  },


  {
    id: 'account-support',
    label: 'Account & Support',

    items: [
      {
        id: 'notifications',
        label: 'Notifications',
        path: '/candidate/notifications',
        icon: Bell,
        description: 'View important account updates',
      },

      {
        id: 'settings',
        label: 'Settings',
        path: '/candidate/settings',
        icon: Settings,
        description: 'Manage your account preferences',
      },

      {
        id: 'help-support',
        label: 'Help & Support',
        path: '/contact',
        icon: CircleHelp,
        description: 'Get help and contact HireSmart support',
        isPublic: true,
      },
    ],
  },
]


// Flatten all navigation items
export const candidateWorkspaceNavigation =
  candidateNavigationGroups.flatMap(
    (group) => group.items
  )


// Find the matching navigation item
export function getCandidateNavigationItem(pathname) {

  if (typeof pathname !== 'string') {
    return null
  }

  const normalizedPath =
    pathname.replace(/\/+$/, '') || '/'

  const exactMatch =
    candidateWorkspaceNavigation.find(
      (item) => item.path === normalizedPath
    )

  if (exactMatch) {
    return exactMatch
  }

  return candidateWorkspaceNavigation.find(
    (item) =>
      !item.isPublic &&
      normalizedPath.startsWith(`${item.path}/`)
  ) || null
}


// Get the active workspace navigation group
export function getCandidateNavigationGroup(pathname) {

  const activeItem =
    getCandidateNavigationItem(pathname)

  if (!activeItem) {
    return null
  }

  return candidateNavigationGroups.find(
    (group) =>
      group.items.some(
        (item) => item.id === activeItem.id
      )
  ) || null
}


// Get the current workspace page title
export function getCandidatePageTitle(pathname) {

  return (
    getCandidateNavigationItem(pathname)?.label
    || 'Candidate Workspace'
  )
}


// Get the current workspace page description
export function getCandidatePageDescription(pathname) {

  return (
    getCandidateNavigationItem(pathname)?.description
    || 'Manage your professional career with HireSmart'
  )
}


// Generate workspace breadcrumbs
export function getCandidateBreadcrumbs(pathname) {

  const activeItem =
    getCandidateNavigationItem(pathname)

  const breadcrumbs = [
    {
      label: 'Workspace',
      path: '/candidate/dashboard',
    },
  ]

  if (!activeItem) {
    return [
      ...breadcrumbs,
      {
        label: 'Candidate Workspace',
        path: null,
      },
    ]
  }

  return [
    ...breadcrumbs,
    {
      label: activeItem.label,
      path: null,
    },
  ]
}
