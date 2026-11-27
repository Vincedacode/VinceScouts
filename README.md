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

All business and activity details are fictional sample data for visual review. Search does not contact a provider, lead changes are not persisted, and outreach is not generated or sent by an AI integration. Firebase, Google Places, and OpenAI are not configured in this phase.

See [AGENTS.md](./AGENTS.md) for development rules and [ARCHITECTURE.md](./ARCHITECTURE.md) for the proposed product architecture and delivery phases.
