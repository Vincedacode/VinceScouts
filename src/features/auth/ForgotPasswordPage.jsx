import { useState } from 'react'
import { ArrowLeft, MailCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { getAuthErrorMessage } from '../../utils/authErrors.js'
import { AuthError, AuthField, AuthShell, AuthSubmitButton } from './AuthShell.jsx'

export function ForgotPasswordPage() {
  const { resetPassword, configured } = useAuth()
  const [email, setEmail] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setFieldError('')
    setError('')
    setSent(false)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFieldError('Enter a valid email address.')
      return
    }
    if (!configured) {
      setError('Firebase is not configured. Add the VITE_FIREBASE_* values to .env.local and restart Vite.')
      return
    }

    setBusy(true)
    try {
      await resetPassword(email)
      setSent(true)
    } catch (authError) {
      setError(getAuthErrorMessage(authError))
    } finally {
      setBusy(false)
    }
  }

  return <AuthShell eyebrow="Account recovery" title="Reset your password" description="We’ll email a secure link to reset the password for your account.">
    <div className="space-y-4">
      <AuthError>{error}</AuthError>
      {sent && <div role="status" className="flex gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[.07] p-3.5 text-xs leading-relaxed text-emerald-300"><MailCheck size={17} className="mt-0.5 shrink-0" /><span>If an account exists for <strong>{email}</strong>, a password reset email is on its way. Check your inbox and spam folder.</span></div>}
      <form onSubmit={submit} noValidate className="space-y-4">
        <AuthField id="reset-email" label="Email address" type="email" autoComplete="email" inputMode="email" required placeholder="you@example.com" value={email} error={fieldError} onChange={(event) => setEmail(event.target.value)} />
        <AuthSubmitButton busy={busy} disabled={!configured}>Send reset link</AuthSubmitButton>
      </form>
      <Link to="/login" className="flex items-center justify-center gap-2 py-1 text-xs font-semibold text-muted transition hover:text-main"><ArrowLeft size={14} />Back to sign in</Link>
    </div>
  </AuthShell>
}
