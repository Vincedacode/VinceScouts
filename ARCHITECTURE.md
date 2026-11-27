# VinceScouts Architecture Proposal

## Vision and product boundary

VinceScouts is a prospecting workspace for freelance web developers. A developer searches a target area and business category, reviews local business profiles, evaluates web-presence opportunities, and organizes qualified prospects into a private pipeline. AI can summarize observable signals and suggest personalized next steps, while the developer remains responsible for verifying claims and choosing whether to contact a business.

The initial product should focus on a reliable, narrow loop: authenticate → search → inspect and qualify a lead → save it → track outreach. Avoid starting with automated bulk messaging, autonomous lead scoring presented as fact, or a large CRM feature set.

## Recommended architecture

Use a modular single-page React application backed by Firebase, with Cloud Functions as the server-side boundary for privileged integrations:

```text
React + Vite + Tailwind
  ├─ React Router pages and reusable UI
  ├─ Firebase client SDK: Auth + Firestore (user-scoped access)
  └─ HTTPS/Callable Cloud Functions (authenticated requests)
       ├─ Google Places API: location/business discovery
       ├─ OpenAI API: optional lead research and suggestions
       └─ Firestore: validated server-side writes where needed
```

The browser may use Firebase's public client configuration for Auth and Firestore. It must never call OpenAI or privileged Places endpoints with a secret. Cloud Functions authenticate the caller, validate and bound input, enforce per-user limits, call providers using server-held secrets, and return only the data needed by the interface. Firestore Security Rules remain the authorization layer for direct client reads/writes; server SDK access bypasses those rules, so every Function must enforce ownership itself.

Keep the first release as a modular monolith: one frontend and one Functions codebase with clear feature/service boundaries. This is simpler to ship and operate than introducing a separate API server or microservices. Extract services only when scale or team ownership demonstrates a need.

## Proposed folder structure

```text
VinceScouts/
├─ AGENTS.md
├─ ARCHITECTURE.md
├─ README.md
├─ package.json
├─ vite.config.js
├─ index.html
├─ firebase.json
├─ firestore.rules
├─ firestore.indexes.json
├─ .env.example                 # public client config names only; no secrets
├─ src/
│  ├─ app/
│  │  ├─ App.jsx
│  │  ├─ router.jsx
│  │  └─ providers/
│  ├─ components/
│  │  ├─ ui/                    # buttons, inputs, dialogs, loading states
│  │  └─ layout/                # navigation, page shell
│  ├─ features/
│  │  ├─ auth/
│  │  ├─ discovery/
│  │  ├─ leads/
│  │  ├─ pipeline/
│  │  └─ insights/
│  ├─ hooks/
│  ├─ lib/
│  │  ├─ firebase.js
│  │  └─ config.js
│  ├─ services/                 # browser-safe Auth/Firestore/Functions clients
│  ├─ utils/
│  ├─ styles/
│  └─ main.jsx
├─ functions/
│  ├─ package.json
│  └─ src/
│     ├─ index.js
│     ├─ discovery/
│     ├─ research/
│     ├─ middleware/            # auth, validation, quotas/error mapping
│     └─ shared/
└─ public/
```

Keep `features/*` self-contained, with components and feature-specific hooks close to their screens. Promote a component to `components/ui` only when it is genuinely shared. Keep `services` focused on transport and persistence; put business rules in feature/domain modules rather than React components.

## Data and trust boundaries

Suggested initial user-owned collections:

- `users/{uid}`: minimal profile and preferences; avoid duplicating authentication credentials.
- `users/{uid}/leads/{leadId}`: provider place ID, permitted snapshot fields, user notes, status, timestamps, and explicit provenance for generated fields.
- `users/{uid}/searches/{searchId}`: saved search criteria and limited metadata, subject to provider terms.
- `users/{uid}/leads/{leadId}/activities/{activityId}`: user-entered pipeline events such as contacted, replied, or archived.

Finalize fields only alongside the phase that needs them. Apply Firestore rules so each user can access only their own documents. Treat provider records and AI output separately from user-authored fields to support refreshes and corrections without overwriting the user's work. Establish retention and deletion behavior and confirm which Places fields may be persisted before implementing lead snapshots.

## Dependencies and integrations

### Frontend dependencies

- `react`, `react-dom`: UI runtime.
- `vite`: development server and build tool.
- `tailwindcss` plus the Vite integration appropriate to the selected Tailwind version: utility styling.
- `firebase`: browser SDK for Authentication, Firestore, and calling Functions.
- `react-router-dom`: routes and navigation.
- `lucide-react`: interface icons.
- `recharts`: charts when analytics data and a real use case exist; defer installation until that phase if the dashboard is not in the first slice.

### Backend/development dependencies

- Firebase Functions runtime and `firebase-admin` in `functions/` for trusted server operations.
- Firebase CLI as a development tool for emulators, deployment, and rules/index management.
- A server-side OpenAI SDK, if used, installed only in `functions/`.
- No Google Places SDK is required if Functions call the official REST API; use the currently supported Places API endpoints and validate field masks and billing behavior before implementation.

Use JavaScript as requested. Pin compatible versions when the project is initialized and keep frontend and Functions dependencies in their respective package manifests.

### External services

- **Firebase Authentication:** email/password and/or Google sign-in can be selected for the first release. Require authentication before accessing private leads.
- **Cloud Firestore:** user-owned lead records, pipeline status, notes, and preferences, protected by rules and indexes.
- **Firebase Cloud Functions:** authenticated endpoints for Places discovery and OpenAI assistance; secrets configured outside source control.
- **Google Places API:** discovery and selected business details. Confirm exact endpoint, returned fields, attribution, caching/storage limits, quotas, and billing before coding.
- **OpenAI API:** optional structured research or outreach suggestions grounded only in supplied, attributable data. Add human review, cost/usage limits, schema validation, and clear labeling. Do not imply the model browsed or verified facts unless a separate source did so.

## Development phases

1. **Foundation (after plan approval):** initialize Vite/React, Tailwind, Router, Firebase emulators/config, environment example, lint/build basics, and app shell. No live external API calls.
2. **Authentication and access control:** sign-in flow, route protection, user profile bootstrap, Firestore rules, and emulator-based verification.
3. **Lead discovery:** search interface and a Cloud Function for a bounded Places request; display attribution, loading/empty/error states, and quota failures.
4. **Lead workspace:** save and edit user-owned lead details, notes, pipeline stages, and activity history with rules and indexes.
5. **AI assistance:** authenticated Function for a constrained OpenAI task, validated structured response, provenance labels, user review, and usage controls.
6. **Insights and polish:** useful pipeline metrics and charts, accessibility/responsive review, operational monitoring, and production readiness.

Each phase should have a concrete acceptance checklist and focused checks before the next phase begins. The first vertical slice should be small enough to validate the authentication-to-saved-lead path before expanding.

## Main technical challenges

- **Places policy and cost:** field selection, attribution, caching/storage restrictions, and billing vary by endpoint and can constrain how search results become saved leads. Confirm the policy-compatible data model before implementing persistence.
- **Secrets and authorization:** Functions need strict authentication, ownership checks, validation, quotas, and secret management; Admin SDK calls do not inherit Firestore rules.
- **AI reliability:** model output can be wrong or unsupported by source data. Use narrow prompts, structured output validation, traceable input sources, user review, and careful product language.
- **Cost and abuse controls:** Places and OpenAI calls are billable. Bound result counts and text lengths, add per-user quotas, handle retries/timeouts, and avoid duplicate charges.
- **Data freshness and provenance:** business details change, and AI suggestions can become stale. Track source and timestamps, separate generated/user-authored fields, and provide refresh/correction behavior.
- **Privacy and retention:** prospecting notes and activity can be sensitive. Minimize data, scope it to its owner, document deletion, and avoid unnecessary logging.
- **Search and Firestore modeling:** Firestore is not a general full-text search engine. Keep discovery search at Places and use Firestore for user-owned records and structured filters; add a dedicated search service only if validated product needs outgrow this model.
- **Environment separation:** emulator, staging, and production projects must not share accidental credentials or data. Make local defaults safe and deployment configuration explicit.
