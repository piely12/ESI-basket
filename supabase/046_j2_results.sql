-- Résultats de la Journée 2 (28/11/2026).
-- ESMG 50-27 ESTP · E. Projet 34-57 ESI · EPGE 55-31 ESA · ESCPE 49-36 ESCAE
-- Apply after migrations 001 through 045 (045_j2_eprojet_esi_stats.sql). Toute incohérence annule l'ensemble.
begin;
set local lock_timeout = '5s';

do $results$
declare
  v_season_id uuid;
  v_updated integer;
  fixture record;
begin
  select s.id into v_season_id
  from public.seasons s
  join public.competitions c on c.id = s.competition_id
  where c.name = 'Ligue de Basketball INP-HB' and s.name = '2026-2027';
  if v_season_id is null then
    raise exception 'Saison 2026-2027 introuvable.';
  end if;

  for fixture in
    select * from (values
      ('ESMG',      'ESTP',  50, 27),
      ('E. Projet', 'ESI',   34, 57),
      ('EPGE',      'ESA',   55, 31),
      ('ESCPE',     'ESCAE', 49, 36)
    ) as result(home_code, away_code, home_score, away_score)
  loop
    update public.matches m
    set home_score = fixture.home_score,
        away_score = fixture.away_score,
        status = 'termine'
    where m.season_id = v_season_id
      and m.round_number = 2
      and m.home_team_id = (select t.id from public.teams t
        where case when fixture.home_code = 'ESI' then t.is_esi else t.name = fixture.home_code end)
      and m.away_team_id = (select t.id from public.teams t
        where case when fixture.away_code = 'ESI' then t.is_esi else t.name = fixture.away_code end);
    get diagnostics v_updated = row_count;
    if v_updated <> 1 then
      raise exception 'Match % vs % (J2) : % ligne(s) trouvée(s), 1 attendue.', fixture.home_code, fixture.away_code, v_updated;
    end if;
  end loop;
end
$results$;

commit;
