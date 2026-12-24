-- مِداد (Midad): cloud sync + Claude usage limits. Run ONCE in the SAME Supabase project as ميقات, دين and حب
-- (Supabase → SQL Editor → New query → paste → Run). Safe to run again.

-- 1) Books and progress, one row per record. Each user only ever sees their own rows.
create table if not exists public.midad_records (
  id          text        not null,
  user_id     uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  type        text        not null,
  data        jsonb       not null,
  updated_at  bigint      not null,
  deleted     boolean     not null default false,
  server_ts   timestamptz not null default now(),
  primary key (user_id, id)
);
create index if not exists midad_records_pull on public.midad_records (user_id, server_ts);

create or replace function public.midad_touch() returns trigger language plpgsql set search_path = public as $$
begin new.server_ts := clock_timestamp(); return new; end $$;
drop trigger if exists midad_touch on public.midad_records;
create trigger midad_touch before insert or update on public.midad_records for each row execute function public.midad_touch();

alter table public.midad_records enable row level security;
revoke all on public.midad_records from anon;
grant select, insert, update, delete on public.midad_records to authenticated;
drop policy if exists "midad own select" on public.midad_records;
drop policy if exists "midad own insert" on public.midad_records;
drop policy if exists "midad own update" on public.midad_records;
drop policy if exists "midad own delete" on public.midad_records;
create policy "midad own select" on public.midad_records for select using (auth.uid() = user_id);
create policy "midad own insert" on public.midad_records for insert with check (auth.uid() = user_id);
create policy "midad own update" on public.midad_records for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "midad own delete" on public.midad_records for delete using (auth.uid() = user_id);

-- 2) Claude spending per user per month (in US cents). Only the midad-ai Edge Function writes it.
create table if not exists public.midad_usage (
  user_id    uuid    not null references auth.users(id) on delete cascade,
  month      text    not null,
  cents      numeric not null default 0,
  calls      integer not null default 0,
  tokens_in  bigint  not null default 0,
  tokens_out bigint  not null default 0,
  primary key (user_id, month)
);
alter table public.midad_usage enable row level security;
revoke all on public.midad_usage from anon, authenticated;
grant select on public.midad_usage to authenticated;
drop policy if exists "midad usage own select" on public.midad_usage;
create policy "midad usage own select" on public.midad_usage for select using (auth.uid() = user_id);

create or replace function public.midad_spent(p_user uuid) returns json
language sql security definer set search_path = public as $$
  select json_build_object(
    'user_cents',  coalesce((select cents from midad_usage where user_id = p_user and month = to_char(now(), 'YYYY-MM')), 0),
    'total_cents', coalesce((select sum(cents) from midad_usage where month = to_char(now(), 'YYYY-MM')), 0))
$$;
create or replace function public.midad_add(p_user uuid, p_cents numeric, p_in bigint, p_out bigint) returns void
language sql security definer set search_path = public as $$
  insert into midad_usage (user_id, month, cents, calls, tokens_in, tokens_out)
  values (p_user, to_char(now(), 'YYYY-MM'), p_cents, 1, p_in, p_out)
  on conflict (user_id, month) do update set
    cents = midad_usage.cents + excluded.cents, calls = midad_usage.calls + 1,
    tokens_in = midad_usage.tokens_in + excluded.tokens_in, tokens_out = midad_usage.tokens_out + excluded.tokens_out
$$;
-- Only the server (service role) may call these two.
revoke all on function public.midad_spent(uuid) from public, anon, authenticated;
revoke all on function public.midad_add(uuid, numeric, bigint, bigint) from public, anon, authenticated;
grant execute on function public.midad_spent(uuid) to service_role;
grant execute on function public.midad_add(uuid, numeric, bigint, bigint) to service_role;

-- 3) Daily reading reminder (Web Push). Applied Dec 24 2026 with the Supabase connector.
-- midad_push: one row per phone (endpoint), with the reminder time. midad_secret: هامش's own cron key
-- (random, made in the database, readable only by the server), so حب's CRON_SECRET is never reused.
-- Cron job 'hamish-remind' (*/5) posts to the midad-remind Edge Function with header x-hamish-key.
-- This project does not grant new tables to service_role by default, so the Edge Functions need:
grant select, insert, update, delete on public.midad_records, public.midad_usage, public.midad_push, public.midad_secret to service_role;
