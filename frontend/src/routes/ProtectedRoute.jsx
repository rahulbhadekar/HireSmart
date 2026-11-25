
import { Navigate, Outlet } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'

import useAuth from '@/hooks/useAuth'

function ProtectedRoute({ allowedRoles = [] }) {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth()

  // Wait for session restoration
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div
          role="status"
          className="flex flex-col items-center gap-4"
        >

          <LoaderCircle className="h-10 w-10 animate-spin text-violet-600" />

          <p className="text-sm font-medium text-slate-600">
            Checking your session...
          </p>

        </div>

      </div>
    )
  }

  // Redirect unauthenticated users
  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    )
  }

  // Restrict access according to user role
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    return (
      <Navigate
        to="/403"
        replace
      />
    )
  }

  // Render authorized child routes
  return <Outlet />
}

export default ProtectedRoute
