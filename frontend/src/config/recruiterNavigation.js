import {
  LayoutDashboard, UserRound, Building2,
  PlusCircle, BriefcaseBusiness, ClipboardList,
  BrainCircuit, UserRoundCheck, Bell, Settings,
} from 'lucide-react'
export const RECRUITER_LAYOUT_CONFIG = {
  sidebarWidth: 280,
  collapsedSidebarWidth: 80,
  mobileBreakpoint: 1024,
  defaultCollapsed: false,
}
export const RECRUITER_NAVIGATION = [
  {
    id: 'overview',
    title: 'WORKSPACE',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        path: '/recruiter/dashboard',
        icon: LayoutDashboard,
        description: 'Monitor your recruitment activity.',
      },
      {
        id: 'profile',
        label: 'Professional Profile',
        path: '/recruiter/profile',
        icon: UserRound,
        description: 'Manage your professional information.',
      },
      {
        id: 'company',
        label: 'Company Management',
        path: '/recruiter/company',
        icon: Building2,
        description: 'Manage your employer profile.',
      },
    ],
  },
  {
    id: 'recruitment',
    title: 'RECRUITMENT',
    items: [
      {
        id: 'post-job',
        label: 'Post a Job',
        path: '/recruiter/post-job',
        icon: PlusCircle,
        description: 'Create new job opportunities.',
      },
      {
        id: 'jobs',
        label: 'Manage Jobs',
        path: '/recruiter/jobs',
        icon: BriefcaseBusiness,
        description: 'Manage your job listings.',
      },
      {
        id: 'applications',
        label: 'Applications',
        path: '/recruiter/applications',
        icon: ClipboardList,
        description: 'Manage your hiring pipeline.',
      },
    ],
  },
  {
    id: 'ai-recruitment',
    title: 'AI RECRUITMENT',
    items: [
      {
        id: 'candidate-matching',
        label: 'AI Candidate Matching',
        path: '/recruiter/candidate-matching',
        icon: BrainCircuit,
        description: 'Discover relevant candidates.',
        badge: 'AI',
      },
      {
        id: 'shortlisted',
        label: 'Shortlisted Candidates',
        path: '/recruiter/shortlisted',
        icon: UserRoundCheck,
        description: 'Manage shortlisted candidates.',
      },
    ],
  },
  {
    id: 'preferences',
    title: 'PREFERENCES',
    items: [
      {
        id: 'notifications',
        label: 'Notifications',
        path: '/recruiter/notifications',
        icon: Bell,
        description: 'Stay updated with recruitment activity.',
      },
      {
        id: 'settings',
        label: 'Settings',
        path: '/recruiter/settings',
        icon: Settings,
        description: 'Manage your account and preferences.',
      },
    ],
  },
]
export const RECRUITER_NAVIGATION_ITEMS =
  RECRUITER_NAVIGATION.flatMap((group) => group.items)
export function getRecruiterNavigationItem(pathname = '') {
  const path = pathname.split('?')[0].split('#')[0]
    .replace(/\/+$/, '')
  return RECRUITER_NAVIGATION_ITEMS.find(
    (item) => item.path === (
      path === '/recruiter' ? '/recruiter/dashboard' : path
    )
  ) ?? null
}
export function getRecruiterPageTitle(pathname) {
  return getRecruiterNavigationItem(pathname)?.label
    ?? 'Workspace Page Not Found'
}
export function getRecruiterPageDescription(pathname) {
  return getRecruiterNavigationItem(pathname)?.description
    ?? 'The requested workspace page does not exist.'
}
export function getRecruiterBreadcrumbs(pathname) {
  return [
    {
      label: 'Recruiter Workspace',
      path: '/recruiter/dashboard',
    },
    {
      label: getRecruiterPageTitle(pathname),
      path: null,
    },
  ]
}
