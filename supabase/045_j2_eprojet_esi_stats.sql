-- Statistiques de E. Projet 34-57 ESI (Journée 2, 28/11/2026), fiche du match.
-- Apply after migrations 001 through 044. Toute incohérence annule l'ensemble.
-- Relançable : les statistiques ESI de ce match sont remplacées.
begin;
set local lock_timeout = '5s';

do $stats$
declare
  v_esi uuid;
  v_match uuid;
  v_player uuid;
  v_total integer;
  line record;
begin
  select t.id into v_esi from public.teams t where t.is_esi;
  select m.id into v_match
  from public.matches m join public.teams home on home.id = m.home_team_id
  where m.away_team_id = v_esi and home.name = 'E. Projet' and m.round_number = 2;
  if v_esi is null or v_match is null then
    raise exception 'Match E. Projet - ESI (J2) introuvable.';
  end if;

  delete from public.match_player_stats ps
  using public.players p
  where ps.match_id = v_match and ps.player_id = p.id and p.team_id = v_esi;
  delete from public.match_team_stats where match_id = v_match and team_id = v_esi;

  -- jersey, fouls, 2pts att/made, 3pts att/made, FT att/made, def/off rebounds,
  -- assists, steals, blocks, turnovers, points (sheet).
  for line in
    select * from (values
      ( 8, 0, 6, 3, 4, 1, 2, 0,  1, 1, 4, 4, 0, 0,  9),  -- KOUAMÉ Miguel
      (14, 0, 6, 4, 5, 2, 0, 0,  2, 0, 5, 3, 0, 1, 14),  -- KOUAO Chris-Ivann
      (25, 1, 3, 2, 1, 0, 0, 0,  1, 0, 1, 0, 0, 0,  4),  -- KEITA Almamy
      ( 2, 2, 1, 0, 1, 0, 0, 0,  0, 0, 1, 0, 0, 2,  0),  -- BOTCHI Pethuel
      ( 1, 1, 7, 5, 2, 1, 0, 0,  6, 2, 4, 0, 0, 1, 13),  -- AMON Loïc
      ( 5, 2, 3, 2, 3, 0, 0, 0,  6, 0, 1, 1, 0, 3,  4),  -- GBAGO Marc
      ( 0, 1, 3, 1, 0, 0, 2, 1,  3, 0, 0, 1, 0, 0,  3),  -- KOUASSI Famien
      ( 9, 3, 1, 0, 0, 0, 0, 0,  2, 0, 0, 1, 0, 1,  0),  -- KOCLA Alex
      (33, 2, 7, 5, 0, 0, 3, 0, 10, 3, 3, 0, 0, 7, 10),  -- KONAN Loukou
      (12, 1, 0, 0, 0, 0, 0, 0,  0, 0, 1, 0, 0, 1,  0),  -- KOUAKOU De Paul
      (11, 0, 0, 0, 0, 0, 0, 0,  0, 0, 0, 0, 0, 0,  0),  -- KOUMOIN Péniel
      ( 4, 0, 0, 0, 0, 0, 0, 0,  2, 0, 0, 0, 0, 0,  0)   -- YOBOUE Micael
    ) as sheet(jersey, fouls, two_att, two_made, three_att, three_made, ft_att, ft_made,
               reb_def, reb_off, assists, steals, blocks, turnovers, points)
  loop
    select p.id into v_player from public.players p where p.team_id = v_esi and p.jersey_number = line.jersey;
    if v_player is null then
      raise exception 'Joueur ESI n°% introuvable.', line.jersey;
    end if;
    if line.points <> 2 * line.two_made + 3 * line.three_made + line.ft_made then
      raise exception 'Points incohérents pour le n°%.', line.jersey;
    end if;

    insert into public.match_player_stats (
      match_id, player_id, points, personal_fouls, rebounds_defensive, rebounds_offensive, rebounds,
      assists, steals, blocks, turnovers, fg_made, fg_attempted, three_made, three_attempted,
      ft_made, ft_attempted, published_at
    ) values (
      v_match, v_player, line.points, line.fouls, line.reb_def, line.reb_off, line.reb_def + line.reb_off,
      line.assists, line.steals, line.blocks, line.turnovers,
      line.two_made + line.three_made, line.two_att + line.three_att, line.three_made, line.three_att,
      line.ft_made, line.ft_att, now()
    );
  end loop;

  select coalesce(sum(ps.points), 0) into v_total
  from public.match_player_stats ps join public.players p on p.id = ps.player_id
  where ps.match_id = v_match and p.team_id = v_esi;
  if v_total <> 57 then
    raise exception 'Le total des points joueurs (%) ne correspond pas au score (57).', v_total;
  end if;

  -- Team totals for ESI.
  insert into public.match_team_stats (
    match_id, team_id, points, rebounds, assists, steals, blocks, turnovers, personal_fouls,
    fg_made, fg_attempted, three_made, three_attempted, ft_made, ft_attempted, published_at
  )
  select v_match, v_esi, sum(ps.points), sum(ps.rebounds), sum(ps.assists), sum(ps.steals),
         sum(ps.blocks), sum(ps.turnovers), sum(ps.personal_fouls), sum(ps.fg_made), sum(ps.fg_attempted),
         sum(ps.three_made), sum(ps.three_attempted), sum(ps.ft_made), sum(ps.ft_attempted), now()
  from public.match_player_stats ps join public.players p on p.id = ps.player_id
  where ps.match_id = v_match and p.team_id = v_esi;

  insert into public.match_stats_workflow (
    match_id, home_score_draft, away_score_draft, status, result_checked, team_stats_checked,
    player_stats_checked, anomalies_checked, reviewed_at, published_at, updated_at
  ) values (v_match, 34, 57, 'publie', true, true, true, true, now(), now(), now())
  on conflict (match_id) do update
    set home_score_draft = excluded.home_score_draft, away_score_draft = excluded.away_score_draft,
        status = 'publie', result_checked = true, team_stats_checked = true, player_stats_checked = true,
        anomalies_checked = true, reviewed_at = now(), published_at = now(), updated_at = now();

  -- Résultat affiché sur le site (calendrier, classement) et MVP du match : KOUAO Chris-Ivann (n°14).
  update public.matches
  set home_score = 34, away_score = 57, status = 'termine',
      mvp_player_id = (select p.id from public.players p where p.team_id = v_esi and p.jersey_number = 14)
  where id = v_match;
end;
$stats$;

commit;
