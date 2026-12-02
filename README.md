# VinceScouts

VinceScouts is a prospecting workspace concept for independent web developers. This repository currently contains the Phase 1 frontend foundation and a responsive dashboard preview.

## Run locally

```sh
npm install
npm run dev
```

Create a production bundle with `npm run build` and preview it with `npm run preview`.

## Phase 1 preview

The app uses React and Vite, Tailwind CSS v4 through its official Vite plugin, React Router, Lucide icons, and Recharts. The Dashboard, Discover, Leads, AI Outreach, Analytics, and Settings routes are available from the sidebar. Discover and Leads provide local filtering; Leads can export the visible fictional rows to CSV; the theme switch is saved in local browser storage.

All business and activity details are fictional sample data for visual review. Search does not contact a provider, lead changes are not persisted, and outreach is not generated or sent by an AI integration. Firebase Authentication now protects the workspace; business, lead, search, and outreach data features remain unimplemented.

## Firebase configuration

Copy `.env.example` to `.env.local` and fill in the Firebase Web App values. `.env.local` is excluded from Git. The frontend reads the `VITE_FIREBASE_*` variables in `src/services/firebase.js`; these values are Firebase's client configuration, not server-side secrets. Do not add service account credentials or privileged API keys to Vite variables.

The Firestore rules in `firestore.rules` allow access only beneath the signed-in user's own `users/{uid}` path and validate the root profile shape. `firebase.json` points at these rules. Run `npm run verify:firebase` to check that the live project denies the unauthenticated read-only probe.

## Authentication

The `/login`, `/register`, and `/forgot-password` routes use Firebase email/password authentication and Google popup sign-in. Workspace routes require an authenticated session. Firebase Auth uses local browser persistence, and successful sign-ins create or refresh the owner's `users/{uid}` profile document with server timestamps. The account name, email, and photo are shown in the workspace navigation and Settings.

In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and **Google**, and add `localhost` plus any deployed host under **Authentication → Settings → Authorized domains**. Set the Firebase password reset email template and sender details before launch. The app's Auth state is tested through the build and local server here, but live sign-up, Google OAuth, and password-reset email delivery require these Console settings and a test account.

See [AGENTS.md](./AGENTS.md) for development rules and [ARCHITECTURE.md](./ARCHITECTURE.md) for the proposed product architecture and delivery phases.
