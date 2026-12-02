import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, firebaseConfigured } from '../services/firebase.js'
import { loginWithEmail, loginWithGoogle, logout, registerWithEmail, requestPasswordReset } from '../services/authService.js'
import { ensureUserProfile } from '../services/userService.js'
import { getAuthErrorMessage } from '../utils/authErrors.js'

const AuthContext = createContext(null)

function fallbackProfile(user) {
  if (!user) return null
  return {
    uid: user.uid,
    displayName: user.displayName || user.email?.split('@')[0] || 'VinceScouts user',
    email: user.email || '',
    photoURL: user.photoURL || '',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profileError, setProfileError] = useState('')

  useEffect(() => {
    if (!firebaseConfigured || !auth) {
      setLoading(false)
      return undefined
    }

    let active = true
    let sessionRevision = 0
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      const revision = ++sessionRevision
      setUser(nextUser)
      setProfile(fallbackProfile(nextUser))
      setProfileError('')

      if (!nextUser) {
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const savedProfile = await ensureUserProfile(nextUser)
        if (active && revision === sessionRevision) setProfile({ ...savedProfile, ...fallbackProfile(nextUser) })
      } catch (error) {
        if (active && revision === sessionRevision) {
          setProfileError(getAuthErrorMessage(error))
        }
      } finally {
        if (active && revision === sessionRevision) setLoading(false)
      }
    }, () => {
      if (active) setLoading(false)
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const completeSignIn = useCallback(async (credential) => {
    const signedInUser = credential.user
    setUser(signedInUser)
    setProfile(fallbackProfile(signedInUser))
    setProfileError('')
    try {
      const savedProfile = await ensureUserProfile(signedInUser)
      setProfile({ ...savedProfile, ...fallbackProfile(signedInUser) })
    } catch (error) {
      setProfileError(getAuthErrorMessage(error))
    }
    return credential
  }, [])

  const register = useCallback(async (values) => completeSignIn(await registerWithEmail(values)), [completeSignIn])
  const login = useCallback(async (values) => completeSignIn(await loginWithEmail(values)), [completeSignIn])
  const loginGoogle = useCallback(async () => completeSignIn(await loginWithGoogle()), [completeSignIn])
  const signOut = useCallback(async () => {
    await logout()
    setUser(null)
    setProfile(null)
    setProfileError('')
  }, [])

  const value = useMemo(() => ({
    user,
    profile,
    loading,
    profileError,
    configured: firebaseConfigured,
    register,
    login,
    loginGoogle,
    signOut,
    resetPassword: requestPasswordReset,
  }), [user, profile, loading, profileError, register, login, loginGoogle, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside an AuthProvider.')
  return context
}
