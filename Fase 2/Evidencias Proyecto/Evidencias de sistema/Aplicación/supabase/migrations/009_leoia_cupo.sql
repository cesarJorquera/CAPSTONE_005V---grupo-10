-- 009_leoia_cupo.sql
-- Cupo diario de LeoIA por estudiante. Lo usa la Edge Function `leo-ia`
-- (supabase/functions/leo-ia), que llama a Gemini desde el servidor: así la clave
-- de Gemini ya no viaja en el JavaScript del navegador.
--
-- Se puede ejecutar más de una vez. Requiere la migración 001.

create table if not exists public.uso_leoia (
  user_id uuid not null references auth.users(id) on delete cascade,
  dia date not null,
  consultas integer not null default 0 check (consultas >= 0),
  primary key (user_id, dia)
);

-- Sin permisos ni políticas para la app: solo se modifica con la función de abajo
alter table public.uso_leoia enable row level security;
revoke all on public.uso_leoia from public, anon, authenticated;

-- Suma una consulta al día de hoy (hora de Chile) si queda cupo.
-- Devuelve {"permitido": true|false, "restantes": N}.
create or replace function public.consumir_cupo_leoia(p_limite integer default 40)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_usuario uuid := (select auth.uid());
  v_dia date := (now() at time zone 'America/Santiago')::date;
  v_consultas integer;
begin
  if v_usuario is null then
    raise exception 'Se requiere una sesión para usar LeoIA.' using errcode = '42501';
  end if;
  if p_limite is null or p_limite not between 1 and 200 then
    raise exception 'El límite debe estar entre 1 y 200.' using errcode = '22023';
  end if;

  insert into public.uso_leoia as u (user_id, dia, consultas)
  values (v_usuario, v_dia, 1)
  on conflict (user_id, dia) do update
    set consultas = u.consultas + 1
    where u.consultas < p_limite
  returning u.consultas into v_consultas;

  if v_consultas is null then
    return jsonb_build_object('permitido', false, 'restantes', 0);
  end if;
  return jsonb_build_object('permitido', true, 'restantes', p_limite - v_consultas);
end;
$$;

revoke all on function public.consumir_cupo_leoia(integer) from public, anon;
grant execute on function public.consumir_cupo_leoia(integer) to authenticated;
