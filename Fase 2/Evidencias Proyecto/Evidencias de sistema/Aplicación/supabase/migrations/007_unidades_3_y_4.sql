-- Unidades 3 y 4 de la ruta de aprendizaje.
--
-- 1) Registra los juegos nuevos en el catálogo:
--    6 = Unidad 3 "Lecturas completas", 7 = Unidad 4 "Ojo crítico".
--    Cada lectura se guarda como una sesión con content_id = id del nodo
--    (por ejemplo, 'u3-noticia') y la variante sorteada en details
--    (por ejemplo, {"variante": "u3-noticia-b"}). Cada pregunta es una fila
--    en game_responses, como en las unidades 1 y 2.
--
-- 2) Ajusta la regla de "actividad aprobada" del Leo Dash: en los juegos 6 y 7
--    se aprueba con score >= 75; en los demás juegos se mantiene la regla
--    de 100% correcto (sin cambios para las unidades 1 y 2).
--    La función es la de 005_teacher_dashboard.sql; solo cambia el bloque
--    actividad_aprobada.
--
-- No crea tablas, columnas ni políticas nuevas.

insert into public.games (id, code, name, unit_id)
values
  (6, 'learning_path_texts', 'Ruta de aprendizaje: Lecturas completas', 3),
  (7, 'learning_path_critical', 'Ruta de aprendizaje: Ojo crítico', 4)
on conflict (id) do update
set code = excluded.code,
    name = excluded.name,
    unit_id = excluded.unit_id;

create or replace function public.leer_dashboard_docente(p_dias integer default 30)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  resultado jsonb;
begin
  if auth.uid() is null or not public.usuario_es_docente() then
    raise exception 'Se requiere una cuenta docente para consultar el dashboard.'
      using errcode = '42501';
  end if;

  if p_dias is null or p_dias not between 1 and 90 then
    raise exception 'El periodo debe estar entre 1 y 90 días.'
      using errcode = '22023';
  end if;

  with alumnos as (
    select
      p.id,
      row_number() over (order by p.created_at, p.id)::integer as numero,
      (p.rol = 'docente') as es_docente
    from public.profiles p
    where p.rol = 'alumno'
       or p.id = (select auth.uid())
  ),
  sesiones as (
    select s.*
    from public.game_sessions s
    join alumnos a on a.id = s.user_id
  ),
  respuestas as (
    select r.*, s.user_id, s.game_id, coalesce(g.unit_id, 0) as unit_id
    from public.game_responses r
    join sesiones s on s.id = r.session_id
    left join public.games g on g.id = s.game_id
  ),
  sesiones_resumen as (
    select
      s.user_id,
      count(*)::integer as total,
      count(*) filter (where s.status = 'completed')::integer as completadas,
      count(*) filter (where s.status = 'abandoned')::integer as abandonadas
    from sesiones s
    group by s.user_id
  ),
  respuestas_resumen as (
    select
      r.user_id,
      count(*)::integer as total,
      count(*) filter (where r.is_correct)::integer as correctas,
      max(r.answered_at) as ultima_actividad,
      count(distinct (r.answered_at at time zone 'America/Santiago')::date)::integer as dias_activos
    from respuestas r
    group by r.user_id
  ),
  dias as (
    select distinct
      r.user_id,
      (r.answered_at at time zone 'America/Santiago')::date as dia
    from respuestas r
  ),
  dias_ordenados as (
    select
      d.user_id,
      d.dia,
      d.dia + row_number() over (partition by d.user_id order by d.dia desc)::integer as grupo
    from dias d
  ),
  rachas as (
    select
      d.user_id,
      count(*)::integer as largo,
      max(d.dia) as ultimo_dia
    from dias_ordenados d
    group by d.user_id, d.grupo
  ),
  actividad_aprobada as (
    select distinct s.user_id, s.game_id, s.content_id
    from sesiones s
    where s.status = 'completed'
      and s.total_questions > 0
      and (
        -- Unidades 3 y 4 (juegos 6 y 7): se aprueba con 75% o más
        (s.game_id in (6, 7) and s.score >= 75)
        -- Unidades 1 y 2: se mantiene la regla de 100% correcto
        or (s.game_id not in (6, 7) and s.correct_answers = s.total_questions)
      )
  ),
  actividad_completada as (
    select distinct s.user_id, s.game_id, s.content_id
    from sesiones s
    where s.status = 'completed'
  ),
  sesiones_periodo as (
    select
      s.user_id,
      coalesce(g.unit_id, 0) as unit_id,
      count(*)::integer as total,
      count(*) filter (where s.status = 'completed')::integer as completadas,
      count(*) filter (where s.status = 'abandoned')::integer as abandonadas,
      count(*) filter (where s.status = 'in_progress')::integer as en_curso
    from sesiones s
    left join public.games g on g.id = s.game_id
    where s.started_at >= now() - make_interval(days => p_dias)
    group by s.user_id, coalesce(g.unit_id, 0)
  ),
  habilidades_periodo as (
    select
      r.user_id,
      r.unit_id,
      coalesce(r.assessment_code, 'sin_clasificar') as codigo,
      count(*)::integer as intentos,
      count(*) filter (where r.is_correct)::integer as correctos,
      count(*) filter (where r.attempt_number = 1)::integer as primeros_intentos,
      count(*) filter (where r.attempt_number = 1 and r.is_correct)::integer as primeros_correctos
    from respuestas r
    where r.answered_at >= now() - make_interval(days => p_dias)
    group by r.user_id, r.unit_id, coalesce(r.assessment_code, 'sin_clasificar')
  ),
  eventos_recientes as (
    select
      r.id,
      r.user_id,
      a.numero,
      a.es_docente,
      r.game_id,
      r.unit_id,
      r.item_id,
      r.assessment_code,
      r.is_correct,
      r.attempt_number,
      r.answered_at,
      case when not r.is_correct then r.answer else null end as respuesta_incorrecta
    from respuestas r
    join alumnos a on a.id = r.user_id
    where r.answered_at >= now() - make_interval(days => p_dias)
    order by r.answered_at desc, r.id desc
    limit 40
  )
  select jsonb_build_object(
    'generatedAt', now(),
    'periodDays', p_dias,
    'students', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', a.numero,
        'name', 'Jugador ' || a.numero::text,
        'isTeacher', a.es_docente,
        'totalSessions', coalesce(sr.total, 0),
        'completedSessions', coalesce(sr.completadas, 0),
        'abandonedSessions', coalesce(sr.abandonadas, 0),
        'totalAnswers', coalesce(rr.total, 0),
        'correctAnswers', coalesce(rr.correctas, 0),
        'lastActivityAt', rr.ultima_actividad,
        'activeDays', coalesce(rr.dias_activos, 0),
        'currentStreakDays', coalesce((
          select max(st.largo)
          from rachas st
          where st.user_id = a.id
            and st.ultimo_dia between
              (now() at time zone 'America/Santiago')::date - 1
              and (now() at time zone 'America/Santiago')::date
        ), 0),
        'bestStreakDays', coalesce((
          select max(st.largo)
          from rachas st
          where st.user_id = a.id
        ), 0),
        'completedActivities', coalesce((
          select jsonb_agg(jsonb_build_object('gameId', ac.game_id, 'contentId', ac.content_id))
          from actividad_completada ac
          where ac.user_id = a.id
        ), '[]'::jsonb),
        'passedActivities', coalesce((
          select jsonb_agg(jsonb_build_object('gameId', aa.game_id, 'contentId', aa.content_id))
          from actividad_aprobada aa
          where aa.user_id = a.id
        ), '[]'::jsonb),
        'periodSessions', coalesce((
          select jsonb_agg(jsonb_build_object(
            'unitId', sp.unit_id,
            'total', sp.total,
            'completed', sp.completadas,
            'abandoned', sp.abandonadas,
            'inProgress', sp.en_curso
          ))
          from sesiones_periodo sp
          where sp.user_id = a.id
        ), '[]'::jsonb),
        'periodSkills', coalesce((
          select jsonb_agg(jsonb_build_object(
            'unitId', hp.unit_id,
            'code', hp.codigo,
            'attempts', hp.intentos,
            'correctAttempts', hp.correctos,
            'firstAttempts', hp.primeros_intentos,
            'firstCorrect', hp.primeros_correctos
          ))
          from habilidades_periodo hp
          where hp.user_id = a.id
        ), '[]'::jsonb)
      ) order by a.numero)
      from alumnos a
      left join sesiones_resumen sr on sr.user_id = a.id
      left join respuestas_resumen rr on rr.user_id = a.id
    ), '[]'::jsonb),
    'recentResponses', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', er.id,
        'userId', er.numero,
        'studentName', 'Jugador ' || er.numero::text,
        'isTeacher', er.es_docente,
        'gameId', er.game_id,
        'unitId', er.unit_id,
        'itemId', er.item_id,
        'assessmentCode', er.assessment_code,
        'correct', er.is_correct,
        'attemptNumber', er.attempt_number,
        'answeredAt', er.answered_at,
        'incorrectAnswer', er.respuesta_incorrecta
      ) order by er.answered_at desc, er.id desc)
      from eventos_recientes er
    ), '[]'::jsonb)
  )
  into resultado;

  return resultado;
end;
$$;

revoke all on function public.leer_dashboard_docente(integer) from public, anon;
grant execute on function public.leer_dashboard_docente(integer) to authenticated;
