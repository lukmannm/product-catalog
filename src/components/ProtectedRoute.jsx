import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isCheckingSession } = useAuth()
  const location = useLocation()

  if (isCheckingSession) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-ink-500">
        Memeriksa sesi login...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}
