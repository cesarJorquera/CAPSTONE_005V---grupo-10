-- 008_seguridad_y_auditoria.sql
-- Ajustes de seguridad detectados en la revisión de diciembre. No cambia cómo funciona la app.
--
-- 1) Anonimato también en la base: la cuenta docente deja de poder leer la tabla profiles
--    directamente. El Leo Dash no la necesita: usa leer_dashboard_docente (SECURITY DEFINER),
--    que muestra a cada estudiante como "Jugador N".
-- 2) Límites para que nadie llene la base: tamaño de los campos de texto y JSON, y cantidad
--    de partidas por minuto y de respuestas por partida.
-- 3) Registro de auditoría (registro_auditoria): cambios de rol, cuentas eliminadas y
--    consultas al Leo Dash. Solo se lee desde el panel de Supabase.
--
-- Se puede ejecutar más de una vez. Requiere las migraciones 001 a 007.

-- ---------------------------------------------------------------------------
-- 1) Anonimato en la base
-- ---------------------------------------------------------------------------
drop policy if exists "docente: leer perfiles para dashboard" on public.profiles;

-- ---------------------------------------------------------------------------
-- 2) Límites
-- ---------------------------------------------------------------------------
-- NOT VALID: se aplican a todo lo nuevo sin revisar las filas que ya existen.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'game_responses_limites_check') then
    alter table public.game_responses
      add constraint game_responses_limites_check
      check (
        char_length(item_id) <= 120
        and (assessment_code is null or char_length(assessment_code) <= 120)
        and pg_column_size(answer) <= 16384
      ) not valid;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'game_sessions_limites_check') then
    alter table public.game_sessions
      add constraint game_sessions_limites_check
      check (
        char_length(content_id) <= 120
        and pg_column_size(details) <= 2048
        and total_questions <= 200
      ) not valid;
  end if;
end;
$$;

create index if not exists game_sessions_user_started_idx
  on public.game_sessions (user_id, started_at desc);

-- Máximo 100 partidas nuevas por estudiante en 10 minutos (un uso normal no pasa de 20)
create or replace function public.limitar_partidas_seguidas()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (
    select count(*)
    from public.game_sessions s
    where s.user_id = new.user_id
      and s.started_at > now() - interval '10 minutes'
  ) >= 100 then
    raise exception 'Demasiadas partidas en poco tiempo. Espera unos minutos.'
      using errcode = '54000';
  end if;
  return new;
end;
$$;

revoke all on function public.limitar_partidas_seguidas() from public, anon, authenticated;

drop trigger if exists antes_de_crear_partida_limitar on public.game_sessions;
create trigger antes_de_crear_partida_limitar
  before insert on public.game_sessions
  for each row execute function public.limitar_partidas_seguidas();

-- Máximo 500 respuestas por partida (la tarea más larga, con reintentos, no pasa de 60)
create or replace function public.limitar_respuestas_por_partida()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (
    select count(*)
    from public.game_responses r
    where r.session_id = new.session_id
  ) >= 500 then
    raise exception 'La partida ya tiene demasiadas respuestas.'
      using errcode = '54000';
  end if;
  return new;
end;
$$;

revoke all on function public.limitar_respuestas_por_partida() from public, anon, authenticated;

drop trigger if exists antes_de_guardar_respuesta_limitar on public.game_responses;
create trigger antes_de_guardar_respuesta_limitar
  before insert on public.game_responses
  for each row execute function public.limitar_respuestas_por_partida();

-- ---------------------------------------------------------------------------
-- 3) Registro de auditoría
-- ---------------------------------------------------------------------------
create table if not exists public.registro_auditoria (
  id bigint generated always as identity primary key,
  ocurrido_en timestamptz not null default now(),
  actor uuid,                                   -- auth.uid(); null si se hizo desde el panel de Supabase
  rol_bd text not null default coalesce(nullif(current_setting('role', true), 'none'), session_user),
                                                -- quién lo hizo: authenticated (desde la app) o postgres (panel de Supabase)
  accion text not null,                         -- cambio_rol | cuenta_eliminada | consulta_leo_dash
  usuario_afectado uuid,
  detalle jsonb not null default '{}'::jsonb
);

create index if not exists registro_auditoria_fecha_idx
  on public.registro_auditoria (ocurrido_en desc);

-- Solo se lee desde el panel de Supabase: sin políticas y sin permisos para la app
alter table public.registro_auditoria enable row level security;
revoke all on public.registro_auditoria from public, anon, authenticated;

create or replace function public.auditar_cambios_de_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.rol is distinct from old.rol then
    insert into public.registro_auditoria (actor, accion, usuario_afectado, detalle)
    values ((select auth.uid()), 'cambio_rol', new.id,
            jsonb_build_object('rol_anterior', old.rol, 'rol_nuevo', new.rol));
  elsif tg_op = 'DELETE' then
    insert into public.registro_auditoria (actor, accion, usuario_afectado, detalle)
    values ((select auth.uid()), 'cuenta_eliminada', old.id,
            jsonb_build_object('rol', old.rol));
  end if;
  return null;
end;
$$;

revoke all on function public.auditar_cambios_de_perfil() from public, anon, authenticated;

drop trigger if exists al_cambiar_perfil_auditar on public.profiles;
create trigger al_cambiar_perfil_auditar
  after update of rol or delete on public.profiles
  for each row execute function public.auditar_cambios_de_perfil();

create or replace function public.registrar_consulta_leo_dash(p_dias integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.registro_auditoria a
    where a.actor = (select auth.uid())
      and a.accion = 'consulta_leo_dash'
      and a.ocurrido_en > now() - interval '10 minutes'
  ) then
    insert into public.registro_auditoria (actor, accion, detalle)
    values ((select auth.uid()), 'consulta_leo_dash', jsonb_build_object('periodo_dias', p_dias));
  end if;
end;
$$;

revoke all on function public.registrar_consulta_leo_dash(integer) from public, anon, authenticated;

-- La función del Leo Dash es la de la 007 (regla de 75% para los juegos 6 y 7);
-- solo se agrega la llamada a registrar_consulta_leo_dash.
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

  -- 008: deja constancia de la consulta (como máximo una vez cada 10 minutos por docente,
  -- porque el panel se recarga solo con cada respuesta nueva)
  perform public.registrar_consulta_leo_dash(p_dias);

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
