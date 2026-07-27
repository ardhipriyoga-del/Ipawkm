# IP Admission Workspace

Aplikasi manajemen pasien rawat inap RS EMC Pekayon — mengelola admission, operan, billing, monitoring, dan AI assistant.

## Run & Operate

- `pnpm --filter @workspace/emc-admission run dev` — run frontend (port 26052)
- `pnpm --filter @workspace/api-server run dev` — run API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Shadcn UI, Wouter (hash routing)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- AI: Groq API (llama-3.3-70b-versatile) via `/api/ai/chat`
- Build: esbuild (CJS bundle for API server)

## Where things live

- `artifacts/emc-admission/` — React frontend SPA
  - `src/pages/` — all page components
  - `src/components/Layout.tsx` — sidebar navigation
  - `src/context/` — Auth + App context
  - `src/lib/` — helpers: db, auth, cloudSync, trakcare, apiConfig, etc.
- `artifacts/api-server/src/routes/` — Express routes
  - `trakcare.ts` — proxy to TrakCare HTML dashboard
  - `cloud.ts` — Google Apps Script cloud backup
  - `aiAssistant.ts` — Groq LLM chat streaming
  - `ktm.ts` — KTM (Konfirmasi Tindakan Medis) monitoring endpoint
  - `health.ts` — healthcheck

## Architecture decisions

- Uses hash-based routing (`useHashLocation`) for compatibility with static hosting
- Local IndexedDB (`idb`) for all patient/settings data; cloud backup via Google Apps Script
- API server acts as a proxy for TrakCare to avoid CORS
- KTM monitoring polls `/api/trakcare/ktm` every 45s; cache stored in localStorage
- `__IS_REPLIT__` build-time flag distinguishes Replit proxy vs Netlify/standalone mode

## Product

- **Dashboard** — pasien rawat inap aktif, SPRI, rencana pulang
- **Monitoring KTM** — auto-refresh 45s, notifikasi suara + popup untuk KTM baru, riwayat
- **AI Assistant** — chat dengan Groq LLM dengan context data aplikasi
- **Cloud Backup** — sinkronisasi data ke/dari Google Sheets via GAS
- **Activity Log, Reports, Settings** — audit trail dan konfigurasi

## User preferences

_Jangan rubah coding yang sudah ada — hanya tambah fitur baru di atas yang ada._

## Gotchas

- `GROQ_API_KEY` environment variable required for AI Assistant
- TrakCare endpoints internal RS — hanya bisa diakses dari jaringan internal
- KTM parser menggunakan HTML scraping; jika endpoint API internal tersedia, ganti dengan API call langsung

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
