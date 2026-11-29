-- =====================================================================
-- MATHS QUEST · 🎡 Spin the wheel: new question games  (run in the spelling-bee project)
-- Each slice is now its own kind of question. 8 questions a round.
-- 5 stars for every right answer + a 20-star bonus for 6 or more right.
-- Up to 3 rounds with stars a day; the bonus is won once.
-- =====================================================================
alter table public.mq_spins add column if not exists rounds int not null default 0;
alter table public.mq_spins add column if not exists paid   int not null default 0;

-- the 8 slices of the wheel, in order (must match play.html)
create or replace function public.mq_spin_kinds(p_grade int) returns text[]
language sql immutable as $$
  select array['missing', 'compare', 'truefalse', 'pattern', 'oddone', 'riddle', 'story', 'place']
$$;
create or replace function public.mq_spin_reward(p_kind text) returns int
language sql immutable as $$
  select case when p_kind in ('missing','compare','truefalse','pattern','oddone','riddle','story','place') then 20
              else case p_kind when 'right10' then 5 when 'quest1' then 6 when 'quest2' then 10 when 'speed' then 6 when 'trial' then 8
                     when 'camp' then 5 when 'check' then 10 when 'daily' then 6 when 'right25' then 12 else 5 end end
$$;

create or replace function public.mq_spin_today(p_code text)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare k mq_students; r mq_spins;
begin
  select * into k from mq_kid(p_code); if k.id is null then return jsonb_build_object('error', 'code'); end if;
  select * into r from mq_spins where student_id = k.id and day = (now() at time zone 'Asia/Dubai')::date;
  if not found then return jsonb_build_object('spun', false); end if;
  return jsonb_build_object('spun', true, 'kind', r.kind, 'reward', r.reward, 'done', r.done, 'at', r.created_at,
                            'rounds', r.rounds, 'paid', r.paid,
                            'slot', array_position(mq_spin_kinds(k.grade), r.kind));
end $$;

-- one round of 8 wheel questions finished: pay 5 stars a right answer, + bonus for 6 or more
create or replace function public.mq_spin_round(p_code text, p_right int)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare k mq_students; r mq_spins; d date := (now() at time zone 'Asia/Dubai')::date; n int; e int := 0; win boolean;
begin
  select * into k from mq_kid(p_code); if k.id is null then return jsonb_build_object('error', 'code'); end if;
  select * into r from mq_spins where student_id = k.id and day = d for update;
  if not found then return jsonb_build_object('error', 'spin'); end if;
  if not r.done and r.rounds < 3 then
    n := greatest(0, least(8, coalesce(p_right, 0)));
    win := n >= 6;
    e := 5 * n + case when win then r.reward else 0 end;
    update mq_spins set rounds = rounds + 1, paid = paid + e, done = win,
           done_at = case when win then now() else done_at end
     where student_id = k.id and day = d;
    if e > 0 then
      insert into mq_progress (student_id) values (k.id) on conflict do nothing;
      update mq_progress set stars = coalesce(stars, 0) + e where student_id = k.id;
    end if;
  end if;
  return mq_spin_today(p_code) || jsonb_build_object('stars', (select stars from mq_progress where student_id = k.id), 'earned', e);
end $$;
grant execute on function public.mq_spin_round(text, int) to anon, authenticated;
