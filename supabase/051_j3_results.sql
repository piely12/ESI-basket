-- Résultats de la Journée 3 (05/12/2026).
-- ESCPE 70-33 ESTP · ESCAE 45-32 ESA · E. Projet 40-62 EPGE · ESI 36-47 ESMG
-- Apply after migrations 001 through 050. Toute incohérence annule l'ensemble.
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
      ('ESCPE',     'ESTP',  70, 33),
      ('ESCAE',     'ESA',   45, 32),
      ('E. Projet', 'EPGE',  40, 62),
      ('ESI',       'ESMG',  36, 47)
    ) as result(home_code, away_code, home_score, away_score)
  loop
    update public.matches m
    set home_score = fixture.home_score,
        away_score = fixture.away_score,
        status = 'termine'
    where m.season_id = v_season_id
      and m.round_number = 3
      and m.home_team_id = (select t.id from public.teams t
        where case when fixture.home_code = 'ESI' then t.is_esi else t.name = fixture.home_code end)
      and m.away_team_id = (select t.id from public.teams t
        where case when fixture.away_code = 'ESI' then t.is_esi else t.name = fixture.away_code end);
    get diagnostics v_updated = row_count;
    if v_updated <> 1 then
      raise exception 'Match % vs % (J3) : % ligne(s) trouvée(s), 1 attendue.', fixture.home_code, fixture.away_code, v_updated;
    end if;
  end loop;
end
$results$;

commit;
