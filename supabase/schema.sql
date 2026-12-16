-- QUEST 2027 judging results: one row per placement.
-- The unique constraint makes a resubmission update the existing placement.
create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  event_id text not null,
  event_name text not null,
  level text not null,
  subevent_id text not null,
  subevent_name text not null,
  position smallint not null check (position between 1 and 3),
  student_name text not null,
  school_name text not null,
  score smallint not null check (score in (30, 20, 10)),
  submitted_at timestamptz not null default now(),
  constraint results_event_level_subevent_position_key
    unique (event_id, level, subevent_id, position)
);

alter table public.results enable row level security;

grant select on public.results to anon, authenticated;
grant insert, update on public.results to authenticated;

drop policy if exists "Public can read results" on public.results;
create policy "Public can read results"
  on public.results for select
  to anon, authenticated
  using (true);

drop policy if exists "Signed-in judges can add results" on public.results;
create policy "Signed-in judges can add results"
  on public.results for insert
  to authenticated
  with check ((auth.jwt() ->> 'email') = 'judge@quest2027.app');

drop policy if exists "Signed-in judges can edit results" on public.results;
create policy "Signed-in judges can edit results"
  on public.results for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'judge@quest2027.app')
  with check ((auth.jwt() ->> 'email') = 'judge@quest2027.app');

-- Enable live admin chart updates. If the table is already in the publication,
-- enable it in Database > Publications in the Supabase dashboard instead.
do $$
begin
  alter publication supabase_realtime add table public.results;
exception
  when duplicate_object then null;
end
$$;
