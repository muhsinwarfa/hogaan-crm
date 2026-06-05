-- ============================================================================
--  Hogaan CRM — database schema
--  Run this once in the Supabase SQL Editor on a NEW project (Pro org),
--  strictly separate from Hogaan production. Ships with NO seed data.
-- ============================================================================

-- ── Enums (verbatim labels; ordering is significant for stage & source) ──────
create type org_type       as enum ('Foundation','NGO / Nonprofit','Government',
                                     'Employer (pilot)','Impact investor','Other');
create type source         as enum ('Founder network','Referral','Inbound','Outbound',
                                     'Event / conference','Partner intro','Other');
create type geography      as enum ('USA','Kenya','Somalia/Somaliland',
                                     'East Africa (other)','Europe','Global');
create type stage          as enum ('1. Identified','2. Contacted','3. Meeting held',
                                     '4. Price presented','5. Verbal commit',
                                     '6. Agreement signed','7. Active cohort','8. Renewal',
                                     '9. Closed — lost');               -- accepted deviation
create type owner          as enum ('Hamse','Muhsinka','Ifrah');
create type warmth         as enum ('Orbit-warm','Introduced','Cold');
create type channel        as enum ('Meeting','Call','Email','WhatsApp','Event','Other');
create type price_reaction as enum ('Not yet presented','Accepted as-is','Negotiated down',
                                     'Pushed back - too high','Asked for bespoke','Declined');
create type task_status    as enum ('Open','Done','Blocked');

-- ── updated_at trigger function ──────────────────────────────────────────────
create or replace function set_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end
$$;

-- ── Tables ───────────────────────────────────────────────────────────────────
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  org_type org_type,
  geography geography,
  source source,
  relationship_owner owner,
  website text,
  context text,                 -- one line
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization_id uuid not null references organizations(id) on delete restrict,
  title text,
  warmth warmth,
  email text,
  phone_whatsapp text,
  relationship_notes text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- owner / next_action / next_action_due are intentionally NULLABLE so the health
-- view can flag any opportunity that slips through; the UI enforces them on save.
create table opportunities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization_id uuid not null references organizations(id) on delete restrict,
  stage stage not null default '1. Identified',
  owner owner,
  cohort_seats int,
  value_usd numeric(12,2),
  expected_close date,
  price_reaction price_reaction default 'Not yet presented',
  renewal_trigger_date date,
  next_action text,
  next_action_owner owner,
  next_action_due date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table interactions (
  id uuid primary key default gen_random_uuid(),
  occurred_on date not null default current_date,
  organization_id uuid not null references organizations(id) on delete restrict,
  contact_id uuid references contacts(id) on delete set null,   -- nullable
  channel channel,
  logged_by owner,
  summary text,
  outcome text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization_id uuid references organizations(id) on delete set null,  -- nullable
  owner owner,
  due_date date,
  status task_status not null default 'Open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Triggers (five explicit statements) ──────────────────────────────────────
create trigger t_org_updated           before update on organizations
  for each row execute function set_updated_at();
create trigger t_contacts_updated      before update on contacts
  for each row execute function set_updated_at();
create trigger t_opportunities_updated before update on opportunities
  for each row execute function set_updated_at();
create trigger t_interactions_updated  before update on interactions
  for each row execute function set_updated_at();
create trigger t_tasks_updated         before update on tasks
  for each row execute function set_updated_at();

-- ── Views ────────────────────────────────────────────────────────────────────
-- Per-opportunity health. Closed-lost is filtered out entirely.
-- Precedence: MISSING (null owner/next_action/next_action_due) beats OVERDUE.
create view opportunity_health as
select
  o.id,
  o.name,
  o.organization_id,
  case
    when o.owner is null or o.next_action is null or o.next_action_due is null
      then '⚠ MISSING'
    when o.next_action_due < current_date
      then '⚠ OVERDUE'
    else 'OK'
  end as health
from opportunities o
where o.stage <> '9. Closed — lost';

-- Single-row scalar KPIs. Closed-lost excluded from EVERY metric.
-- Open pipeline = stages 1–5; committed = stages 6–8 (accepted deviation).
create view dashboard_kpis as
select
  (select coalesce(sum(value_usd), 0) from opportunities
     where stage in ('1. Identified','2. Contacted','3. Meeting held',
                     '4. Price presented','5. Verbal commit'))               as open_pipeline_value,
  (select count(*) from opportunities
     where stage in ('1. Identified','2. Contacted','3. Meeting held',
                     '4. Price presented','5. Verbal commit'))               as open_opportunity_count,
  (select coalesce(sum(value_usd), 0) from opportunities
     where stage in ('6. Agreement signed','7. Active cohort','8. Renewal')) as committed_value,
  (select count(*) from opportunities
     where price_reaction is not null
       and price_reaction <> 'Not yet presented'
       and stage <> '9. Closed — lost')                                      as prices_presented_count,
  (
    (select count(*) from opportunities
       where next_action_due < current_date
         and stage <> '9. Closed — lost')
    +
    (select count(*) from tasks
       where status = 'Open' and due_date < current_date)
  )                                                                          as overdue_count,
  (select count(*) from opportunities
     where (owner is null or next_action is null or next_action_due is null)
       and stage <> '9. Closed — lost')                                      as missing_data_count;

-- Stage breakdown keeps ALL stages incl. closed-lost, in enum order (zero-filled).
create view pipeline_by_stage as
select s.stage, count(o.id) as count
from unnest(enum_range(null::stage)) as s(stage)
left join opportunities o on o.stage = s.stage
group by s.stage
order by s.stage;

-- Workbook "ORGANIZATIONS BY SOURCE": counts ORGANIZATIONS, every source (zero-filled).
create view organizations_by_source as
select src.source, count(org.id) as count
from unnest(enum_range(null::source)) as src(source)
left join organizations org on org.source = src.source
group by src.source
order by src.source;
