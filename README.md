# AQUA STUDIO 2.0

**Tagline:** From Design to Digital Business.  
**Contact:** aqua.studio.business@gmail.com

## Architecture Overview

AQUA STUDIO 2.0 is a multi-page digital agency and business management platform built with Next.js (App Router), React, TypeScript, Tailwind CSS, Firebase Authentication, Cloud Firestore, and server-side AI/automation routes.

### Public Website Routes
- `/` — Home (Hero, Studio Intro, Services Overview, Featured Projects, Why Choose Us, Work Process, Pricing Preview, CTA)
- `/services` — Detailed breakdown of all 5 agency services
- `/projects` — Filterable portfolio showcase (AQUA STUDIO, NØRTH, AQUARIA) with Case Study & Live Preview modals
- `/pricing` — Configurable LAUNCH, GROW, and SIGNATURE packages + comparison matrix
- `/about` — Studio Introduction, Mission, Vision, Values, Work Philosophy
- `/contact` — Validated project inquiry form persisting to Firestore and triggering optional n8n webhook
- `/faq`, `/privacy`, `/terms` — FAQ and legal documentation

### Secure Workspaces
- `/portal` — Scoped Client Portal (Dashboard, My Projects, Project Progress, Tasks, Messages, Files & Documents, Invoices, Account Settings)
- `/admin` — 17-module Admin Dashboard (Overview, Clients, Projects, Services, Pricing, Orders & Inquiries, Messages, Tasks, Invoices, Finance, Portfolio, Website Content, Users & Roles, Notifications, Automations, AI Assistant, Settings)

## Environment Variables & External Integrations

1. **AI Assistant (`GEMINI_API_KEY` or `OLLAMA_BASE_URL`)**
   - Default provider uses `@google/genai` (`gemini-4-hydrogen`) on the server via `/api/ai/assistant`.
   - To switch to a self-hosted Ollama instance later, set `AI_PROVIDER="ollama"`, `OLLAMA_BASE_URL`, and `OLLAMA_MODEL` in environment secrets.
   - Public assistant answers service/pricing questions only; Admin assistant requires a verified Admin Firebase ID token.

2. **n8n Automation Webhooks**
   - `N8N_INQUIRY_WEBHOOK_URL` — Triggered on new inquiry submission (`new_inquiry`).
   - `N8N_PROJECT_WEBHOOK_URL` — Triggered when project status changes in Admin (`project_updates`).
   - `N8N_TASK_WEBHOOK_URL` — Triggered by Admin task deadline checks (`task_reminders`).
   - `N8N_WEBHOOK_SECRET` — Optional HMAC-SHA256 signing secret sent via `X-Aqua-Signature`.
   - Until configured in environment secrets, the Automations module accurately displays `Not Configured` and persists records locally in Firestore without faking external delivery.

## Verification & Deployment

- Run unit tests: `npx --yes tsx --test lib/domain/agency-logic.test.ts`
- Lint code & Firestore rules: `npm run lint`
- Production build: `npm run build`
- Start server: `npm run start`
