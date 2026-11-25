export function getDashboardPath(role) {
  switch (role) {
    case 'CANDIDATE':
      return '/candidate/dashboard'

    case 'RECRUITER':
      return '/recruiter/dashboard'

    default:
      return '/'
  }
}