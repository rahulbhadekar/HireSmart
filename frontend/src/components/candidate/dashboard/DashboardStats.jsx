
import {
  Bookmark,
  ClipboardList,
  FileText,
  UserRoundCheck,
} from 'lucide-react'

import DashboardStatCard from './DashboardStatCard'


export default function DashboardStats({
  statistics,
}) {

  const profileCompletion =
    statistics.profile_completion

  const cards = [

    {
      id: 'applications',

      title: 'Total Applications',

      value: statistics.total_applications,

      description: 'Track your job applications',

      icon: ClipboardList,

      color: 'blue',

      path: '/candidate/applications',
    },

    {
      id: 'saved-jobs',

      title: 'Saved Jobs',

      value: statistics.saved_jobs,

      description: 'Your saved opportunities',

      icon: Bookmark,

      color: 'violet',

      path: '/candidate/saved-jobs',
    },

    {
      id: 'resumes',

      title: 'Uploaded Resumes',

      value: statistics.total_resumes,

      description: 'Manage your documents',

      icon: FileText,

      color: 'emerald',

      path: '/candidate/resumes',
    },

    {
      id: 'profile-completion',

      title: 'Profile Completion',

      value: `${profileCompletion}%`,

      description:
        profileCompletion === 100
          ? 'Your profile is complete'
          : 'Complete your professional profile',

      icon: UserRoundCheck,

      color: 'amber',

      path: '/candidate/profile',

      progress: profileCompletion,
    },

  ]

  return (

    <section aria-label="Dashboard statistics">

      <div className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2
        xl:grid-cols-4
        xl:gap-5
      ">

        {cards.map((card, index) => (

          <DashboardStatCard

            key={card.id}

            {...card}

            index={index}

          />

        ))}

      </div>

    </section>

  )
}
