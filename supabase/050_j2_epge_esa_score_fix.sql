-- Correction du score de EPGE – ESA (Journée 2) : 55-32 au lieu de 55-31.
-- Apply after migrations 001 through 049.
begin;
set local lock_timeout = '5s';

do $fix$
declare
  v_updated integer;
begin
  update public.matches m
  set home_score = 55, away_score = 32
  from public.teams home, public.teams away
  where home.id = m.home_team_id and home.name = 'EPGE'
    and away.id = m.away_team_id and away.name = 'ESA'
    and m.round_number = 2;
  get diagnostics v_updated = row_count;
  if v_updated <> 1 then
    raise exception 'Match EPGE - ESA (J2) : % ligne(s) trouvée(s), 1 attendue.', v_updated;
  end if;
end;
$fix$;

commit;
