import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

export function AuthLoadingScreen() {
  return <main className="flex min-h-screen items-center justify-center bg-[#0b1020] text-slate-300"><div className="flex items-center gap-3 text-sm"><span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-400/30 border-t-blue-400" />Checking your session…</div></main>
}

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <AuthLoadingScreen />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return children || <Outlet />
}

export function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <AuthLoadingScreen />
  return user ? <Navigate to="/" replace /> : children
}
