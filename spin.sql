-- =====================================================================
-- MATHS QUEST · 🎡 Spin the wheel  (run in the spelling-bee project)
-- One spin a day. The wheel lands on a challenge; finishing it gives bonus stars.
-- The challenge is picked here, so spinning again in the browser changes nothing.
-- =====================================================================
create table if not exists public.mq_spins (
  student_id uuid not null references public.mq_students(id) on delete cascade,
  day        date not null,
  kind       text not null,
  reward     int  not null,
  done       boolean not null default false,
  created_at timestamptz not null default now(),
  done_at    timestamptz,
  primary key (student_id, day)
);
alter table public.mq_spins enable row level security;

-- the 8 slices of the wheel, in order (must match play.html)
create or replace function public.mq_spin_kinds(p_grade int) returns text[]
language sql immutable as $$
  select array['right10', 'quest1', 'speed', 'trial', 'camp', case when p_grade >= 2 then 'check' else 'quest2' end, 'daily', 'right25']
$$;
create or replace function public.mq_spin_reward(p_kind text) returns int
language sql immutable as $$
  select case p_kind when 'right10' then 5 when 'quest1' then 6 when 'quest2' then 10 when 'speed' then 6 when 'trial' then 8
                     when 'camp' then 5 when 'check' then 10 when 'daily' then 6 when 'right25' then 12 else 5 end
$$;

create or replace function public.mq_spin_today(p_code text)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare k mq_students; r mq_spins;
begin
  select * into k from mq_kid(p_code); if k.id is null then return jsonb_build_object('error', 'code'); end if;
  select * into r from mq_spins where student_id = k.id and day = (now() at time zone 'Asia/Dubai')::date;
  if not found then return jsonb_build_object('spun', false); end if;
  return jsonb_build_object('spun', true, 'kind', r.kind, 'reward', r.reward, 'done', r.done, 'at', r.created_at,
                            'slot', array_position(mq_spin_kinds(k.grade), r.kind));
end $$;

create or replace function public.mq_spin(p_code text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare k mq_students; ks text[]; i int; d date := (now() at time zone 'Asia/Dubai')::date;
begin
  select * into k from mq_kid(p_code); if k.id is null then return jsonb_build_object('error', 'code'); end if;
  if not exists (select 1 from mq_spins where student_id = k.id and day = d) then
    ks := mq_spin_kinds(k.grade); i := 1 + floor(random() * array_length(ks, 1))::int;
    insert into mq_spins (student_id, day, kind, reward) values (k.id, d, ks[i], mq_spin_reward(ks[i])) on conflict do nothing;
  end if;
  return mq_spin_today(p_code);
end $$;

create or replace function public.mq_spin_done(p_code text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare k mq_students; r mq_spins; d date := (now() at time zone 'Asia/Dubai')::date;
begin
  select * into k from mq_kid(p_code); if k.id is null then return jsonb_build_object('error', 'code'); end if;
  update mq_spins set done = true, done_at = now() where student_id = k.id and day = d and not done returning * into r;
  if found then
    insert into mq_progress (student_id) values (k.id) on conflict do nothing;
    update mq_progress set stars = coalesce(stars, 0) + r.reward where student_id = k.id;
  end if;
  return mq_spin_today(p_code) || jsonb_build_object('stars', (select stars from mq_progress where student_id = k.id), 'earned', coalesce(r.reward, 0));
end $$;
grant execute on function public.mq_spin_today(text), public.mq_spin(text), public.mq_spin_done(text) to anon, authenticated;
