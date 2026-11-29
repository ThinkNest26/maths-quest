-- =====================================================================
-- MATHS QUEST · ⚔️ Times Table Trials  (run in the spelling-bee project)
-- Training Camp (teacher-set tables), Speed Trial (sets the explorer rank),
-- Check Practice (25 questions, 6 seconds each) and Class Battles.
-- Every answer is checked here and counted per fact (e.g. 7x8) for the
-- teacher's heatmap.
-- =====================================================================

create table if not exists public.mq_tt_games (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.mq_students(id) on delete cascade,
  school_id   uuid not null,
  class_name  text not null default '',
  mode        text not null check (mode in ('camp', 'trial', 'check')),
  correct     int  not null default 0,
  wrong       int  not null default 0,
  avg_ms      int,
  created_at  timestamptz not null default now()
);
create index if not exists mq_tt_games_kid on public.mq_tt_games (student_id, created_at desc);
create index if not exists mq_tt_games_school on public.mq_tt_games (school_id, created_at);

create table if not exists public.mq_tt_facts (
  student_id  uuid not null references public.mq_students(id) on delete cascade,
  fact        text not null,                    -- smaller number first, e.g. 7x8
  n           int  not null default 0,          -- times asked
  right_n     int  not null default 0,          -- times right
  ms_sum      bigint not null default 0,        -- time spent on right answers
  recent      text not null default '',         -- last 10 answers, 1 = right
  updated_at  timestamptz not null default now(),
  primary key (student_id, fact)
);

create table if not exists public.mq_tt_settings (
  school_id   uuid not null default my_school(),
  class_name  text not null,
  tables      int[] not null,
  updated_at  timestamptz not null default now(),
  primary key (school_id, class_name)
);

create table if not exists public.mq_tt_battles (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null default my_school(),
  class_a     text not null,
  class_b     text not null,
  starts_at   timestamptz not null,
  ends_at     timestamptz not null,
  created_by  text not null default '',
  created_at  timestamptz not null default now()
);

alter table public.mq_tt_games    enable row level security;
alter table public.mq_tt_facts    enable row level security;
alter table public.mq_tt_settings enable row level security;
alter table public.mq_tt_battles  enable row level security;

drop policy if exists mq_tt_settings_school on public.mq_tt_settings;
create policy mq_tt_settings_school on public.mq_tt_settings for all to authenticated
  using (school_id = my_school()) with check (school_id = my_school());
drop policy if exists mq_tt_battles_school on public.mq_tt_battles;
create policy mq_tt_battles_school on public.mq_tt_battles for all to authenticated
  using (school_id = my_school()) with check (school_id = my_school());

-- tables a grade practises when the teacher has not chosen any
create or replace function public.mq_tt_default_tables(p_grade int) returns int[]
language sql immutable as $$
  select case when p_grade <= 1 then array[2,5,10]
              when p_grade = 2 then array[2,3,4,5,8,10]
              else array[2,3,4,5,6,7,8,9,10,11,12] end
$$;

-- a class's score in a battle: right answers per child (so small classes are not at a disadvantage)
create or replace function public.mq_tt_class_score(p_school uuid, p_class text, p_from timestamptz, p_to timestamptz)
returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('total', coalesce(sum(g.correct), 0), 'kids', k.n,
           'avg', case when k.n > 0 then round(coalesce(sum(g.correct), 0)::numeric / k.n, 1) else 0 end,
           'players', count(distinct g.student_id))
    from (select count(*) n from mq_students where school_id = p_school and active and lower(class_name) = lower(p_class)) k
    left join mq_tt_games g on g.school_id = p_school and lower(g.class_name) = lower(p_class)
         and g.created_at >= p_from and g.created_at < p_to and g.mode in ('camp', 'trial')
   group by k.n
$$;
revoke execute on function public.mq_tt_class_score(uuid, text, timestamptz, timestamptz) from public, anon, authenticated;

-- ---------------------------------------------------------------- the child
create or replace function public.mq_tt_me(p_code text)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare k mq_students; tb int[];
begin
  select * into k from mq_kid(p_code);
  if k.id is null then return jsonb_build_object('error', 'code'); end if;
  select tables into tb from mq_tt_settings where school_id = k.school_id and lower(class_name) = lower(k.class_name) and k.class_name <> '';
  return jsonb_build_object(
    'tables', to_jsonb(coalesce(tb, mq_tt_default_tables(k.grade))),
    'set_by_teacher', tb is not null,
    'trial_tables', to_jsonb(mq_tt_default_tables(greatest(k.grade, 0))),
    'trial_avg', (select round(avg(avg_ms)) from (select avg_ms from mq_tt_games where student_id = k.id and mode = 'trial' and avg_ms is not null
                    order by created_at desc limit 10) x),
    'trials', (select count(*) from mq_tt_games where student_id = k.id and mode = 'trial'),
    'best_trial', (select max(correct) from mq_tt_games where student_id = k.id and mode = 'trial'),
    'best_check', (select max(correct) from mq_tt_games where student_id = k.id and mode = 'check'),
    'today', (select count(*) from mq_tt_games where student_id = k.id and (created_at at time zone 'Asia/Dubai')::date = (now() at time zone 'Asia/Dubai')::date),
    'facts', coalesce((select jsonb_object_agg(fact, jsonb_build_array(n, right_n, case when right_n > 0 then ms_sum / right_n end, recent))
                         from mq_tt_facts where student_id = k.id), '{}'::jsonb),
    'battles', coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'class_a', b.class_a, 'class_b', b.class_b, 'ends_at', b.ends_at,
                           'mine', case when lower(b.class_a) = lower(k.class_name) then 'a' else 'b' end,
                           'a', mq_tt_class_score(b.school_id, b.class_a, b.starts_at, b.ends_at),
                           'b', mq_tt_class_score(b.school_id, b.class_b, b.starts_at, b.ends_at)) order by b.ends_at)
                         from mq_tt_battles b where b.school_id = k.school_id and k.class_name <> ''
                          and (lower(b.class_a) = lower(k.class_name) or lower(b.class_b) = lower(k.class_name))
                          and now() >= b.starts_at and now() < b.ends_at + interval '2 days'), '[]'::jsonb));
end $$;

-- answers: [{"a":7,"b":8,"g":56,"ms":2100}, ...]   g = the child's answer (null when time ran out)
create or replace function public.mq_tt_save(p_code text, p_mode text, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare k mq_students; x jsonb; a int; b int; g int; ms int; ok boolean; f text;
        nright int := 0; nwrong int := 0; msr bigint := 0; earned int := 0; games_today int;
begin
  select * into k from mq_kid(p_code);
  if k.id is null then return jsonb_build_object('error', 'code'); end if;
  if p_mode not in ('camp', 'trial', 'check') then return jsonb_build_object('error', 'mode'); end if;
  select count(*) into games_today from mq_tt_games where student_id = k.id
     and (created_at at time zone 'Asia/Dubai')::date = (now() at time zone 'Asia/Dubai')::date;
  for x in select * from jsonb_array_elements(coalesce(p_answers, '[]'::jsonb)) limit 200 loop
    if (x ->> 'a') !~ '^[0-9]{1,2}$' or (x ->> 'b') !~ '^[0-9]{1,2}$' then continue; end if;
    a := (x ->> 'a')::int; b := (x ->> 'b')::int;
    if a > 12 or b > 12 then continue; end if;
    g := case when (x ->> 'g') ~ '^[0-9]{1,4}$' then (x ->> 'g')::int end;
    ms := least(greatest(coalesce(case when (x ->> 'ms') ~ '^[0-9]{1,7}$' then (x ->> 'ms')::int end, 0), 0), 60000);
    ok := g is not null and g = a * b;
    if ok then nright := nright + 1; msr := msr + ms; else nwrong := nwrong + 1; end if;
    f := least(a, b) || 'x' || greatest(a, b);
    insert into mq_tt_facts as t (student_id, fact, n, right_n, ms_sum, recent, updated_at)
    values (k.id, f, 1, ok::int, case when ok then ms else 0 end, case when ok then '1' else '0' end, now())
    on conflict (student_id, fact) do update
      set n = t.n + 1, right_n = t.right_n + ok::int, ms_sum = t.ms_sum + case when ok then ms else 0 end,
          recent = right(t.recent || case when ok then '1' else '0' end, 10), updated_at = now();
  end loop;
  if nright + nwrong = 0 then return jsonb_build_object('error', 'empty'); end if;
  insert into mq_tt_games (student_id, school_id, class_name, mode, correct, wrong, avg_ms)
  values (k.id, k.school_id, k.class_name, p_mode, nright, nwrong, case when nright > 0 then (msr / nright)::int end);
  -- stars: 1 for every 5 right answers, up to 10 a game, for the first 6 games each day
  if games_today < 6 then earned := least(10, nright / 5); end if;
  if earned > 0 then
    insert into mq_progress (student_id) values (k.id) on conflict do nothing;
    update mq_progress set stars = coalesce(stars, 0) + earned where student_id = k.id;
  end if;
  return mq_tt_me(p_code) || jsonb_build_object('earned', earned, 'stars', (select stars from mq_progress where student_id = k.id),
           'game', jsonb_build_object('correct', nright, 'wrong', nwrong, 'avg_ms', case when nright > 0 then (msr / nright)::int end));
end $$;
grant execute on function public.mq_tt_me(text), public.mq_tt_save(text, text, jsonb) to anon, authenticated;

-- ---------------------------------------------------------------- the teacher
-- every child in a class: rank speed, games and their facts (for the heatmap)
create or replace function public.mq_tt_class(p_class text)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := my_school();
begin
  if v is null then raise exception 'not signed in'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', s.id, 'name', s.first_name || coalesce(' ' || s.last_name, ''), 'grade', s.grade,
      'trial_avg', (select round(avg(avg_ms)) from (select avg_ms from mq_tt_games where student_id = s.id and mode = 'trial' and avg_ms is not null order by created_at desc limit 10) x),
      'games', (select count(*) from mq_tt_games where student_id = s.id),
      'best_check', (select max(correct) from mq_tt_games where student_id = s.id and mode = 'check'),
      'last', (select max(created_at) from mq_tt_games where student_id = s.id),
      'facts', coalesce((select jsonb_object_agg(fact, jsonb_build_array(n, right_n, case when right_n > 0 then ms_sum / right_n end, recent))
                           from mq_tt_facts where student_id = s.id), '{}'::jsonb)) order by s.first_name)
    from mq_students s where s.school_id = v and s.active and lower(s.class_name) = lower(p_class)), '[]'::jsonb);
end $$;

create or replace function public.mq_tt_battle_list()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := my_school();
begin
  if v is null then raise exception 'not signed in'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'class_a', b.class_a, 'class_b', b.class_b, 'starts_at', b.starts_at, 'ends_at', b.ends_at,
           'a', mq_tt_class_score(v, b.class_a, b.starts_at, b.ends_at), 'b', mq_tt_class_score(v, b.class_b, b.starts_at, b.ends_at)) order by b.starts_at desc)
    from mq_tt_battles b where b.school_id = v), '[]'::jsonb);
end $$;
revoke execute on function public.mq_tt_class(text), public.mq_tt_battle_list() from public, anon;
grant execute on function public.mq_tt_class(text), public.mq_tt_battle_list() to authenticated;
