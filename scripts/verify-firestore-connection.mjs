const { VITE_FIREBASE_API_KEY: apiKey, VITE_FIREBASE_PROJECT_ID: projectId } = process.env

async function main() {
  if (!apiKey || !projectId) {
    console.error('Firebase configuration is missing. Fill in .env.local first.')
    process.exitCode = 1
    return
  }

  const probePath = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/connectionChecks/connectivityProbe?key=${encodeURIComponent(apiKey)}`

  try {
    const response = await fetch(probePath, { signal: AbortSignal.timeout(15000) })
    const result = await response.json().catch(() => ({}))
    const status = result?.error?.status

    if (response.status === 403 && status === 'PERMISSION_DENIED') {
      console.log('Firestore is reachable. The unauthenticated probe was denied by Firestore rules, as expected.')
      return
    }

    if (response.status === 401 && status === 'UNAUTHENTICATED') {
      console.log('Firestore API is reachable and requires an authenticated Firebase user. The SDK config reached the expected endpoint.')
      return
    }

    if (response.status === 404 && status === 'NOT_FOUND') {
      console.error('Firestore is reachable, but the probe was not denied. Publish firestore.rules before allowing client access.')
      process.exitCode = 1
      return
    }

    console.error(`Firestore connectivity check failed (HTTP ${response.status}${status ? `, ${status}` : ''}).`)
    if (result?.error?.message) console.error(result.error.message)
    process.exitCode = 1
  } catch (error) {
    console.error(`Could not reach Firestore: ${error.message}`)
    process.exitCode = 1
  }
}

await main()
