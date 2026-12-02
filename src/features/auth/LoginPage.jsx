import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { getAuthErrorMessage } from '../../utils/authErrors.js'
import { AuthError, AuthField, AuthShell, AuthSubmitButton, GoogleSignInButton } from './AuthShell.jsx'

export function LoginPage() {
  const { login, loginGoogle, configured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [googleBusy, setGoogleBusy] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const destination = location.state?.from?.pathname || '/'

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!values.password) nextErrors.password = 'Enter your password.'
    setFieldErrors(nextErrors)
    setError('')
    if (Object.keys(nextErrors).length || !configured) {
      if (!configured) setError('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local and restart Vite.')
      return
    }

    setBusy(true)
    try {
      await login(values)
      navigate(destination, { replace: true })
    } catch (authError) {
      setError(getAuthErrorMessage(authError))
    } finally {
      setBusy(false)
    }
  }

  const continueWithGoogle = async () => {
    setError('')
    setGoogleBusy(true)
    try {
      await loginGoogle()
      navigate(destination, { replace: true })
    } catch (authError) {
      setError(getAuthErrorMessage(authError))
    } finally {
      setGoogleBusy(false)
    }
  }

  return <AuthShell eyebrow="Welcome back" title="Sign in to VinceScouts" description="Pick up where you left off and keep your client pipeline moving." footer={<>New to VinceScouts? <Link to="/register" className="font-semibold text-blue-400 hover:text-blue-300">Create an account</Link></>}>
    <div className="space-y-4">
      <AuthError>{error}</AuthError>
      <GoogleSignInButton onClick={continueWithGoogle} busy={googleBusy} disabled={!configured || busy} />
      <div className="flex items-center gap-3 py-1"><span className="h-px flex-1 bg-[var(--line)]" /><span className="text-[10px] font-medium uppercase tracking-wider text-muted">or continue with email</span><span className="h-px flex-1 bg-[var(--line)]" /></div>
      <form onSubmit={submit} noValidate className="space-y-4">
        <AuthField id="login-email" label="Email address" type="email" autoComplete="email" inputMode="email" required placeholder="you@example.com" value={values.email} error={fieldErrors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
        <div className="space-y-1.5"><div className="flex items-center justify-between gap-3"><label htmlFor="login-password" className="text-xs font-semibold text-soft">Password</label><Link to="/forgot-password" className="text-[11px] font-semibold text-blue-400 hover:text-blue-300">Forgot password?</Link></div><AuthField id="login-password" label="" type="password" autoComplete="current-password" required placeholder="Enter your password" value={values.password} error={fieldErrors.password} onChange={(event) => setValues({ ...values, password: event.target.value })} /></div>
        <AuthSubmitButton busy={busy} disabled={!configured || googleBusy}>Sign in</AuthSubmitButton>
      </form>
    </div>
  </AuthShell>
}
