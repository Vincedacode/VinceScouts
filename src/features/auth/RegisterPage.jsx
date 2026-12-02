import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { getAuthErrorMessage } from '../../utils/authErrors.js'
import { AuthError, AuthField, AuthShell, AuthSubmitButton, GoogleSignInButton } from './AuthShell.jsx'

export function RegisterPage() {
  const { register, loginGoogle, configured } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ displayName: '', email: '', password: '', confirmPassword: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [googleBusy, setGoogleBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (values.displayName.trim().length < 2 || values.displayName.trim().length > 120) nextErrors.displayName = 'Enter a name between 2 and 120 characters.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (values.password.length < 8) nextErrors.password = 'Use a password with at least 8 characters.'
    if (values.confirmPassword !== values.password) nextErrors.confirmPassword = 'The passwords do not match.'
    setFieldErrors(nextErrors)
    setError('')
    if (Object.keys(nextErrors).length || !configured) {
      if (!configured) setError('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local and restart Vite.')
      return
    }

    setBusy(true)
    try {
      await register(values)
      navigate('/', { replace: true })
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
      navigate('/', { replace: true })
    } catch (authError) {
      setError(getAuthErrorMessage(authError))
    } finally {
      setGoogleBusy(false)
    }
  }

  return <AuthShell eyebrow="Get started" title="Create your account" description="Build a thoughtful pipeline for your next local client." footer={<>Already have an account? <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300">Sign in</Link></>}>
    <div className="space-y-4">
      <AuthError>{error}</AuthError>
      <GoogleSignInButton onClick={continueWithGoogle} busy={googleBusy} disabled={!configured || busy} />
      <div className="flex items-center gap-3 py-1"><span className="h-px flex-1 bg-[var(--line)]" /><span className="text-[10px] font-medium uppercase tracking-wider text-muted">or create with email</span><span className="h-px flex-1 bg-[var(--line)]" /></div>
      <form onSubmit={submit} noValidate className="space-y-4">
        <AuthField id="register-name" label="Full name" type="text" autoComplete="name" required maxLength={120} placeholder="Your name" value={values.displayName} error={fieldErrors.displayName} onChange={(event) => setValues({ ...values, displayName: event.target.value })} />
        <AuthField id="register-email" label="Email address" type="email" autoComplete="email" inputMode="email" required placeholder="you@example.com" value={values.email} error={fieldErrors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
        <AuthField id="register-password" label="Password" type="password" autoComplete="new-password" required minLength={8} placeholder="At least 8 characters" value={values.password} error={fieldErrors.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
        <AuthField id="register-confirm-password" label="Confirm password" type="password" autoComplete="new-password" required minLength={8} placeholder="Re-enter your password" value={values.confirmPassword} error={fieldErrors.confirmPassword} onChange={(event) => setValues({ ...values, confirmPassword: event.target.value })} />
        <p className="text-[10px] leading-relaxed text-muted">Use an email address you can access to receive account recovery messages.</p>
        <AuthSubmitButton busy={busy} disabled={!configured || googleBusy}>Create account</AuthSubmitButton>
      </form>
    </div>
  </AuthShell>
}
