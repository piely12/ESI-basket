-- Notifications envoyées à tous les abonnés (actualités, stats) : une ligne par
-- annonce garantit qu'elle ne part qu'une seule fois (lib/push/announcements.ts).
-- Apply after migrations 001 through 046.
begin;
set local lock_timeout = '5s';

create table if not exists public.push_announcements (
  id text primary key check (char_length(id) between 3 and 120),
  created_at timestamptz not null default now(),
  sent_count integer,
  finished_at timestamptz
);

alter table public.push_announcements enable row level security;
revoke all on public.push_announcements from public, anon, authenticated;
grant all on public.push_announcements to service_role;

commit;
