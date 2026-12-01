-- =====================================================================
--  MATHS QUEST — KG1 Maths Basics
--  Lets KG1 children (grade -1) join Maths Quest.
--  Paste ALL of this into Supabase → SQL Editor → New query → Run
--  (in the spelling-bee project). Safe to run more than once.
-- =====================================================================

-- 1) Allow grade -1 (KG1) wherever a Maths Quest grade is stored.
--    Any old rule that only allowed KG2 (0) to Grade 5 is replaced.
do $$
declare t text; c record;
begin
  foreach t in array array['mq_students','mq_classes','mq_tasks','mq_checks','mq_videos','mq_races'] loop
    if to_regclass('public.' || t) is null then continue; end if;
    for c in select conname from pg_constraint
              where conrelid = ('public.' || t)::regclass and contype = 'c'
                and pg_get_constraintdef(oid) ilike '%grade%' loop
      execute format('alter table public.%I drop constraint %I', t, c.conname);
    end loop;
    if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = t and column_name = 'grade') then
      execute format('alter table public.%I add constraint %I check (grade is null or grade between -1 and 8)', t, t || '_grade_range');
    end if;
  end loop;
end $$;

-- 2) Nestopia sync: KG1 children now come across to Maths Quest too
-- ---------------------------------------------------------------- Maths Quest
create or replace function public.nest_mq_sync(p_token text, p_kids jsonb)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v uuid := mq_nest_school(p_token); k jsonb; s mq_students; n int; g int; ref text; fn text; ln text; cls text; nm text;
        added int := 0; linked int := 0; updated int := 0; newcls int := 0; was_linked boolean;
        skipped jsonb := '[]'; tocheck jsonb := '[]'; refs text[] := '{}';
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  for k in select * from jsonb_array_elements(coalesce(p_kids, '[]'::jsonb)) loop
    ref := trim(coalesce(k ->> 'ref', '')); fn := left(trim(coalesce(k ->> 'first', '')), 40);
    ln := nullif(left(trim(coalesce(k ->> 'last', '')), 60), ''); cls := left(trim(coalesce(k ->> 'cls', '')), 40);
    nm := fn || coalesce(' ' || ln, ''); was_linked := false;
    if ref = '' or fn = '' then continue; end if;
    refs := refs || mq_norm_ref(ref);
    g := case when (k ->> 'level') ~ '^-?[0-9]+$' then (k ->> 'level')::int end;
    if g is null or g < -1 or g > 5 then skipped := skipped || jsonb_build_object('name', nm, 'why', 'Maths Quest is for KG1 to Grade 5'); continue; end if;
    if cls <> '' and not exists (select 1 from mq_classes where school_id = v and lower(name) = lower(cls)) then
      insert into mq_classes (school_id, name, grade) values (v, cls, g); newcls := newcls + 1;
    end if;
    select * into s from mq_students where school_id = v and mq_norm_ref(ext_ref) = mq_norm_ref(ref) limit 1;
    if not found then
      select count(*) into n from mq_students where school_id = v and coalesce(trim(ext_ref), '') = '' and grade = g
         and lower(trim(first_name)) in (lower(fn), lower(nm));
      if n = 1 then
        select * into s from mq_students where school_id = v and coalesce(trim(ext_ref), '') = '' and grade = g
           and lower(trim(first_name)) in (lower(fn), lower(nm)) limit 1;
        linked := linked + 1; was_linked := true;
      elsif n > 1 then
        -- same name more than once: the class tells them apart
        select count(*) into n from mq_students where school_id = v and coalesce(trim(ext_ref), '') = '' and grade = g
           and lower(trim(first_name)) in (lower(fn), lower(nm)) and lower(class_name) = lower(cls);
        if n <> 1 then
          tocheck := tocheck || jsonb_build_object('name', nm, 'why', 'More than one child with this name in Maths Quest: add the student number to the right one');
          continue;
        end if;
        select * into s from mq_students where school_id = v and coalesce(trim(ext_ref), '') = '' and grade = g
           and lower(trim(first_name)) in (lower(fn), lower(nm)) and lower(class_name) = lower(cls) limit 1;
        linked := linked + 1; was_linked := true;
      else
        begin
          insert into mq_students (school_id, code, first_name, last_name, grade, class_name, ext_ref)
          values (v, mq_new_code(), fn, ln, g, cls, ref);
          added := added + 1;
        exception when others then
          tocheck := tocheck || jsonb_build_object('name', nm, 'why', case when sqlerrm ilike '%PLAN_LIMIT%' then 'The Maths Quest plan is full' else 'Could not be added' end);
        end;
        continue;
      end if;
    end if;
    if s.first_name is distinct from fn or s.last_name is distinct from ln or s.grade <> g or s.class_name is distinct from cls
       or s.ext_ref is distinct from ref or not s.active then
      update mq_students set first_name = fn, last_name = ln, grade = g, class_name = cls, ext_ref = ref, active = true where id = s.id;
      if not was_linked then updated := updated + 1; end if;
    end if;
  end loop;
  return jsonb_build_object('added', added, 'linked', linked, 'updated', updated, 'classes', newcls, 'skipped', skipped, 'check', tocheck,
    'extra', coalesce((select jsonb_agg(first_name || coalesce(' ' || last_name, '') order by first_name) from mq_students
                        where school_id = v and active and coalesce(trim(ext_ref), '') = ''), '[]'::jsonb),
    'left',  coalesce((select jsonb_agg(first_name || coalesce(' ' || last_name, '') order by first_name) from mq_students
                        where school_id = v and active and coalesce(trim(ext_ref), '') <> '' and not (mq_norm_ref(ext_ref) = any(refs))), '[]'::jsonb));
end $$;

-- done
select 'KG1 is ready in Maths Quest' as result;
