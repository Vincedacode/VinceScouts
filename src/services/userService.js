import { doc, runTransaction, serverTimestamp } from 'firebase/firestore'
import { assertFirebaseConfigured, db } from './firebase.js'

function profileFromAuthUser(user) {
  return {
    uid: user.uid,
    displayName: user.displayName || user.email?.split('@')[0] || 'VinceScouts user',
    email: user.email || '',
    photoURL: user.photoURL || '',
  }
}

export async function ensureUserProfile(user) {
  assertFirebaseConfigured()
  if (!db) throw new Error('Cloud Firestore could not be initialized.')

  const reference = doc(db, 'users', user.uid)
  const authProfile = profileFromAuthUser(user)

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(reference)
    if (!snapshot.exists()) {
      transaction.set(reference, {
        ...authProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      return authProfile
    }

    const savedProfile = snapshot.data()
    const profileUpdates = {}
    if (savedProfile.displayName !== authProfile.displayName) profileUpdates.displayName = authProfile.displayName
    if (savedProfile.photoURL !== authProfile.photoURL) profileUpdates.photoURL = authProfile.photoURL

    if (Object.keys(profileUpdates).length > 0) {
      profileUpdates.updatedAt = serverTimestamp()
      transaction.update(reference, profileUpdates)
    }

    return { ...savedProfile, ...profileUpdates, ...authProfile }
  })
}
