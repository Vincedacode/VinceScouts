import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { assertFirebaseConfigured, auth } from './firebase.js'

function getAuthInstance() {
  assertFirebaseConfigured()
  if (!auth) throw new Error('Firebase Authentication could not be initialized.')
  return auth
}

async function withLocalPersistence(action) {
  const authInstance = getAuthInstance()
  await setPersistence(authInstance, browserLocalPersistence)
  return action(authInstance)
}

export function registerWithEmail({ displayName, email, password }) {
  return withLocalPersistence(async (authInstance) => {
    const credential = await createUserWithEmailAndPassword(authInstance, email.trim(), password)
    const name = displayName.trim()
    if (name) await updateProfile(credential.user, { displayName: name })
    return credential
  })
}

export function loginWithEmail({ email, password }) {
  return withLocalPersistence((authInstance) =>
    signInWithEmailAndPassword(authInstance, email.trim(), password),
  )
}

export function loginWithGoogle() {
  return withLocalPersistence((authInstance) => {
    const provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
    return signInWithPopup(authInstance, provider)
  })
}

export function logout() {
  return signOut(getAuthInstance())
}

export function requestPasswordReset(email) {
  return withLocalPersistence((authInstance) =>
    sendPasswordResetEmail(authInstance, email.trim()),
  )
}
