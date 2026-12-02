const authMessages = {
  'auth/email-already-in-use': 'An account with this email already exists. Try signing in instead.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/invalid-credential': 'The email or password is incorrect.',
  'auth/invalid-login-credentials': 'The email or password is incorrect.',
  'auth/user-disabled': 'This account has been disabled. Contact support for help.',
  'auth/user-not-found': 'No account was found for that email address.',
  'auth/wrong-password': 'The email or password is incorrect.',
  'auth/weak-password': 'Choose a stronger password and try again.',
  'auth/too-many-requests': 'There have been too many attempts. Wait a little and try again.',
  'auth/network-request-failed': 'A network error interrupted the request. Check your connection and retry.',
  'auth/popup-closed-by-user': 'The Google sign-in window was closed before sign-in finished.',
  'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
  'auth/cancelled-popup-request': 'Another Google sign-in window is already open.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase Authentication yet.',
  'auth/operation-not-supported-in-this-environment': 'This browser cannot open the selected sign-in flow. Try a modern browser with pop-ups enabled.',
  'auth/unauthorized-domain': 'This site domain is not authorized in Firebase Authentication settings.',
  'auth/account-exists-with-different-credential': 'This email is already registered with another sign-in method.',
  'auth/requires-recent-login': 'For security, sign out and sign in again before trying this action.',
  'firestore/permission-denied': 'Your account is signed in, but Firestore blocked the profile request. Check the published user-scoped security rules.',
  'firestore/unavailable': 'Your account is signed in, but Firestore is temporarily unavailable. Check your connection and retry.',
  'permission-denied': 'Your account is signed in, but Firestore blocked the profile request. Check the published user-scoped security rules.',
  unavailable: 'Your account is signed in, but Firestore is temporarily unavailable. Check your connection and retry.',
}

export function getAuthErrorMessage(error) {
  if (error?.code && authMessages[error.code]) return authMessages[error.code]
  if (error?.message?.startsWith('Firebase configuration is incomplete')) return error.message
  if (error?.code?.startsWith('firestore/')) return authMessages[error.code] || 'Your account is signed in, but Firestore could not load your profile.'
  if (error?.message?.includes('Cloud Firestore')) return 'Your account is signed in, but its profile could not be saved. Check that firestore.rules have been published.'
  return 'Something went wrong. Please try again.'
}
