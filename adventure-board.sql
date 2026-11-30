-- Maths Quest Adventures: class leaderboard (run once in the Supabase SQL Editor, spelling-bee project)
-- Weekly points: every adventure coin earned = 1 point, every gem = 10 points. A new week starts every Monday (UAE time).
-- Children only ever see first names of children in their own class, and only through these two functions.

create table if not exists public.mq_adv_points(
  student_id uuid not null references public.mq_students(id) on delete cascade,
  week text not null,
  points int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (student_id, week)
);
alter table public.mq_adv_points enable row level security;
revoke all on public.mq_adv_points from anon, authenticated;

-- add points for this week (at most 1,000 per call and 50,000 per week, so the board stays fair)
create or replace function public.mq_adv_week(p_code text, p_add int)
returns int
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_id uuid;
  v_wk text := to_char(now() at time zone 'Asia/Dubai', 'IYYY-"W"IW');
  v_add int := least(greatest(coalesce(p_add, 0), 0), 1000);
  v_pts int;
begin
  if p_code is null or length(trim(p_code)) < 3 then return null; end if;
  select id into v_id from mq_students
   where upper(code) = upper(trim(p_code)) and coalesce(active, true)
   limit 1;
  if v_id is null then return null; end if;
  insert into mq_adv_points(student_id, week, points) values (v_id, v_wk, v_add)
  on conflict (student_id, week)
  do update set points = least(mq_adv_points.points + v_add, 50000), updated_at = now()
  returning points into v_pts;
  return v_pts;
end $$;

-- this week's top 10 in the child's own class (same school, grade and class), first names only
create or replace function public.mq_adv_board(p_code text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  me mq_students;
  v_wk text := to_char(now() at time zone 'Asia/Dubai', 'IYYY-"W"IW');
  v_rows jsonb;
  v_me jsonb;
begin
  if p_code is null or length(trim(p_code)) < 3 then return null; end if;
  select * into me from mq_students
   where upper(code) = upper(trim(p_code)) and coalesce(active, true)
   limit 1;
  if me.id is null then return null; end if;

  with cls as (
    select s.id, s.first_name
      from mq_students s
     where coalesce(s.active, true)
       and (s.id = me.id or (me.school_id is not null
            and s.school_id = me.school_id
            and s.grade is not distinct from me.grade
            and lower(trim(coalesce(s.class_name, ''))) = lower(trim(coalesce(me.class_name, '')))))
  ), pts as (
    select c.id, c.first_name, coalesce(w.points, 0) as p
      from cls c
      left join mq_adv_points w on w.student_id = c.id and w.week = v_wk
  ), ranked as (
    select id, first_name, p, rank() over (order by p desc) as r from pts
  )
  select
    coalesce(jsonb_agg(jsonb_build_object('n', split_part(trim(first_name), ' ', 1), 'p', p, 'me', id = me.id)
             order by p desc, first_name) filter (where p > 0 and r <= 10), '[]'::jsonb),
    (select jsonb_build_object('p', p, 'r', r) from ranked where id = me.id)
  into v_rows, v_me
  from ranked;

  return jsonb_build_object('rows', v_rows, 'me', v_me,
    'cls', nullif(trim(coalesce(me.class_name, '')), ''), 'week', v_wk);
end $$;

revoke all on function public.mq_adv_week(text, int) from public;
revoke all on function public.mq_adv_board(text) from public;
grant execute on function public.mq_adv_week(text, int) to anon, authenticated;
grant execute on function public.mq_adv_board(text) to anon, authenticated;
