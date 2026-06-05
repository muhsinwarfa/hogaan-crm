# Hogaan CRM

A lightweight, passcode-gated web app that ports Hogaan's institutional pipeline
workbook to one live source of truth — usable from a phone in under 60 seconds per
entry. Built with Next.js (App Router) + Supabase + Tailwind, deployed on Vercel.

- **No user accounts.** A single shared passcode gates the whole app (HttpOnly cookie,
  HMAC session token). All database access happens server-side with the service-role
  key — no Supabase keys or queries ever reach the browser.
- **Five entities:** Organizations, Contacts, Opportunities (Pipeline), Interactions,
  Tasks. Every lookup is a dropdown; invalid states are unrepresentable (enums + FKs).
- **Read-only dashboard** computed from SQL views.
- **CSV export** per entity — the HubSpot migration path.

---

## Local development

```bash
cp .env.local.example .env.local   # then fill in the three values
npm install
npm run dev                        # http://localhost:3000
```

Open `/unlock`, enter the passcode, and you're in.

### Environment variables

| Variable                     | Where it's used        | Notes                                            |
| ---------------------------- | ---------------------- | ------------------------------------------------ |
| `CRM_PASSCODE`               | middleware, `/api/unlock` | The shared passcode. Also the HMAC session key.  |
| `SUPABASE_URL`               | server data layer      | New Supabase project URL (Settings → API).       |
| `SUPABASE_SERVICE_ROLE_KEY`  | server data layer      | service_role key — **secret, server-only.**      |

`.env.local` is git-ignored. Never commit real values.

---

## Deploy (zero CLI required)

### 1. Supabase

1. In the existing Supabase **Pro org**, create a **NEW project** — strictly separate
   from Hogaan production. (This database holds only CRM data.)
2. Open the **SQL Editor** and run the contents of [`supabase/schema.sql`](supabase/schema.sql)
   once. It creates the enums, five tables, `updated_at` triggers, and four views.
3. **Settings → API**: copy the **Project URL** and the **service_role** key.

The app ships with **no seed data** — it launches empty and looks intentional doing so.
Smoke-test with throwaway entries and delete them from each entity's edit page.

### 2. Vercel

1. Push this repo to a new **private** GitHub repository.
2. Import it into Vercel as a new project (framework auto-detected as Next.js).
3. Add the three environment variables above under **Production** and **Preview**.
4. Deploy, open `/unlock`, and confirm the passcode works.

---

## How it fits together

```
middleware.ts            Passcode gate (Edge). Redirects to /unlock unless the
                         session cookie is valid. Covers /api/export/* too.
app/(app)/*              Authenticated pages, wrapped in the brand shell.
app/unlock               Passcode page (no shell).
app/api/unlock           Verifies the passcode, sets the session cookie.
app/api/export/*         CSV download per entity.
lib/supabase/server.ts   Service-role client — `import 'server-only'` keeps it
                         out of any client bundle.
lib/actions/*            Server actions (create / update / delete) with required-
                         field validation and an optimistic-concurrency guard.
lib/queries.ts           Server read helpers (lists, dropdown feeds, view reads).
supabase/schema.sql      The whole database.
```

### Behavior worth knowing

- **No orphan deals:** every opportunity must have an owner, a next action, and a
  next-action due date to save. The `opportunity_health` view flags any that slip
  through as `⚠ MISSING`; past-due ones show `⚠ OVERDUE`.
- **Concurrency:** edits are last-write-wins, guarded by `updated_at` — if a record
  changed since you opened it, the save is rejected with "reload and retry."
- **Accepted deviations from workbook parity:**
  1. A `9. Closed — lost` stage (excluded from KPIs and health; hidden on the pipeline
     behind a "Show closed-lost" toggle).
  2. A `committed_value` KPI (sum of stages 6–8), shown beside open pipeline value.

### Out of scope for v1 (parking lot)

Kanban views · reminders / notifications · WhatsApp integration · charts beyond the
dashboard tables · user accounts / auth providers · logout / rate limiting / passcode
rotation · multi-tenant · soft-delete & audit logs · seed/demo data · bulk import ·
search & filtering · attachments.
