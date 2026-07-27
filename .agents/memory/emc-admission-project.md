---
name: EMC Admission project structure
description: Key decisions and quirks for the IP Admission Workspace (emc-admission) project
---

## Core architecture

- Frontend: `artifacts/emc-admission` — React + Vite, hash-based routing (`useHashLocation`), Tailwind CSS + Shadcn UI
- Backend: `artifacts/api-server` — Express 5, no database access in routes (all data is local IndexedDB on client)
- Data persistence: client-side IndexedDB (`idb` library), backed up to Google Apps Script / Google Drive

## Routing

- Hash-based: uses `wouter` with `useHashLocation` in `src/lib/hashLocation.ts`
- All routes go through `ProtectedRoute` (checks `localStorage.emc_session`)
- `BASE_PATH` env var from artifact.toml is used in vite config

## Authentication

- Local-only: stored in `localStorage` (key: `emc_session`) with configurable auto-timeout
- No server-side session — purely client-side
- On login: syncs users from cloud; on logout: backs up to cloud

## TrakCare integration

- API server proxies HTML pages from `appsprn.emc.id` (internal RS network only)
- Uses regex-based HTML parsing — no DOM dependency
- KTM endpoint: `/api/trakcare/ktm` — polls `appsprn.emc.id/trakcare/dashboard/list/trakcareANLT/type/ktm/hospital/4`
- KTM monitoring cache in `localStorage` key `ktm_monitoring_cache`

## KTM Monitoring feature

- Page: `artifacts/emc-admission/src/pages/monitoringKtm.tsx`
- API route: `artifacts/api-server/src/routes/ktm.ts`
- Auto-refresh: 45 seconds, toggle ON/OFF
- Sound: Web Audio API beep (triple tone) on new KTM
- Popup notification + sonner toast for new patients
- Riwayat: removed patients saved to `localStorage` key `ktm_riwayat_cache`

**Why:** User instruction says don't change existing code — KTM is additive only.

## Build quirks

- `__IS_REPLIT__` build-time constant in vite.config.ts — detects Replit environment for API proxy
- `getApiBaseUrl()` returns empty string on Replit (relative URLs) or VITE_API_BASE_URL for external
- api-server uses esbuild bundle — `pnpm run build && pnpm run start`

## Dependencies worth noting

- `idb` — IndexedDB wrapper for local data
- `crypto-js` — encryption (passwords in settings)
- `jspdf` + `jspdf-autotable` — PDF export
- `xlsx` — Excel import/export
- `framer-motion` — animations
