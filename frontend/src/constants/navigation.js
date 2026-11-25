
import {
  LayoutDashboard,
  UserRound,
  FileText,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  PlusCircle,
  Users,
  Settings,
  CircleHelp,
  Bell,
} from 'lucide-react'


// Public navigation
export const publicNavigation = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'Find Jobs',
    path: '/jobs',
  },
  {
    label: 'About',
    path: '/about',
  },
  {
    label: 'Contact',
    path: '/contact',
  },
]


// Candidate profile dropdown
export const candidateNavigation = [
  {
    label: 'Dashboard',
    path: '/candidate/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'My Profile',
    path: '/candidate/profile',
    icon: UserRound,
  },
  {
    label: 'My Resumes',
    path: '/candidate/resumes',
    icon: FileText,
  },
  {
    label: 'Saved Jobs',
    path: '/candidate/saved-jobs',
    icon: Bookmark,
  },
  {
    label: 'My Applications',
    path: '/candidate/applications',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Settings',
    path: '/candidate/settings',
    icon: Settings,
  },
  {
    label: 'Help & Support',
    path: '/contact',
    icon: CircleHelp,
  },
]


// Recruiter profile dropdown
export const recruiterNavigation = [
  {
    label: 'Dashboard',
    path: '/recruiter/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'My Profile',
    path: '/recruiter/profile',
    icon: UserRound,
  },
  {
    label: 'Company Profile',
    path: '/recruiter/company',
    icon: Building2,
  },
  {
    label: 'Post a Job',
    path: '/recruiter/post-job',
    icon: PlusCircle,
  },
  {
    label: 'Manage Jobs',
    path: '/recruiter/jobs',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Applications',
    path: '/recruiter/applications',
    icon: Users,
  },
  {
    label: 'Settings',
    path: '/recruiter/settings',
    icon: Settings,
  },
  {
    label: 'Help & Support',
    path: '/contact',
    icon: CircleHelp,
  },
]


// Get navigation based on user role
export function getProfileNavigation(role) {
  switch (role) {
    case 'CANDIDATE':
      return candidateNavigation

    case 'RECRUITER':
      return recruiterNavigation

    default:
      return []
  }
}


// Get notification page based on user role
export function getNotificationNavigation(role) {
  switch (role) {
    case 'CANDIDATE':
      return {
        label: 'Notifications',
        path: '/candidate/notifications',
        icon: Bell,
      }

    case 'RECRUITER':
      return {
        label: 'Notifications',
        path: '/recruiter/notifications',
        icon: Bell,
      }

    default:
      return null
  }
}
