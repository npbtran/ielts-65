-- IELTS 6.5+ – cài đặt Supabase (chạy 1 lần trong SQL Editor)
-- Dùng chung project Supabase với site IELTS Speaking: mọi bảng, hàm, kho file, policy đều có tiền tố i65_ nên không đụng dữ liệu site kia.

create table if not exists public.i65_teachers (email text primary key);

create table if not exists public.i65_access_codes (
  code text primary key,
  student_name text,
  note text,
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  used_at timestamptz,
  attempt_id uuid
);

create table if not exists public.i65_placement_attempts (
  id uuid primary key,
  code text references public.i65_access_codes(code),
  student jsonb,
  answers jsonb,
  auto_scores jsonb,
  writing jsonb,
  speaking_paths text[],
  teacher_scores jsonb,
  submitted_at timestamptz not null default now(),
  graded_at timestamptz
);

alter table public.i65_teachers enable row level security;
alter table public.i65_access_codes enable row level security;
alter table public.i65_placement_attempts enable row level security;

create or replace function public.i65_is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.i65_teachers where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- Chỉ giáo viên (đăng nhập + có email trong bảng i65_teachers) được xem/sửa
drop policy if exists i65_t_codes on public.i65_access_codes;
create policy i65_t_codes on public.i65_access_codes for all to authenticated using (public.i65_is_teacher()) with check (public.i65_is_teacher());
drop policy if exists i65_t_attempts on public.i65_placement_attempts;
create policy i65_t_attempts on public.i65_placement_attempts for all to authenticated using (public.i65_is_teacher()) with check (public.i65_is_teacher());

-- Học viên chỉ kiểm tra mã và nộp bài qua 2 hàm dưới đây
create or replace function public.i65_check_code(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  select * into r from i65_access_codes
   where code = upper(trim(p_code)) and used_at is null and (expires_at is null or expires_at > now());
  if not found then return json_build_object('valid', false); end if;
  return json_build_object('valid', true, 'student_name', r.student_name);
end $$;

create or replace function public.i65_submit_attempt(
  p_id uuid, p_code text, p_student jsonb, p_answers jsonb, p_auto jsonb, p_writing jsonb, p_speaking text[]
) returns uuid
language plpgsql security definer set search_path = public as $$
declare c text := upper(trim(p_code));
begin
  if not exists (select 1 from i65_access_codes where code = c and used_at is null and (expires_at is null or expires_at > now())) then
    raise exception 'Mã không hợp lệ hoặc đã dùng';
  end if;
  insert into i65_placement_attempts(id, code, student, answers, auto_scores, writing, speaking_paths)
  values (p_id, c, p_student, p_answers, p_auto, p_writing, p_speaking);
  update i65_access_codes set used_at = now(), attempt_id = p_id where code = c;
  return p_id;
end $$;

grant execute on function public.i65_check_code(text) to anon, authenticated;
grant execute on function public.i65_submit_attempt(uuid, text, jsonb, jsonb, jsonb, jsonb, text[]) to anon, authenticated;

-- Kho ghi âm Speaking (riêng tư)
insert into storage.buckets (id, name, public) values ('i65-speaking', 'i65-speaking', false)
on conflict (id) do nothing;

-- Học viên chỉ tải file lên thư mục mang mã còn hiệu lực
drop policy if exists i65_sp_upload on storage.objects;
create policy i65_sp_upload on storage.objects for insert to anon, authenticated
with check (
  bucket_id = 'i65-speaking'
  and exists (select 1 from public.i65_access_codes a
              where a.code = (storage.foldername(name))[1] and a.used_at is null
                and (a.expires_at is null or a.expires_at > now()))
);
drop policy if exists i65_sp_update on storage.objects;
create policy i65_sp_update on storage.objects for update to anon, authenticated
using (bucket_id = 'i65-speaking' and exists (select 1 from public.i65_access_codes a where a.code = (storage.foldername(name))[1] and a.used_at is null));
-- Giáo viên nghe được ghi âm
drop policy if exists i65_sp_read on storage.objects;
create policy i65_sp_read on storage.objects for select to authenticated
using (bucket_id = 'i65-speaking' and public.i65_is_teacher());

-- Thêm email giáo viên (sửa email rồi chạy):
insert into public.i65_teachers(email) values ('npbtran@ctu.edu.vn') on conflict do nothing;

-- =====================================================================
-- PHẦN 2: LỚP HỌC (lớp, mã lớp của học viên, tiến độ, bài tập về nhà)
-- =====================================================================
create table if not exists public.i65_cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  schedule text,
  meet_link text,
  unlocked_weeks int not null default 1,
  created_at timestamptz not null default now()
);
create table if not exists public.i65_enrollments (
  code text primary key,
  cohort_id uuid references public.i65_cohorts(id) on delete cascade,
  student_name text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.i65_lesson_progress (
  code text references public.i65_enrollments(code) on delete cascade,
  lesson_id text not null,
  done_at timestamptz not null default now(),
  practice_score int,
  primary key (code, lesson_id)
);
create table if not exists public.i65_submissions (
  id uuid primary key default gen_random_uuid(),
  code text references public.i65_enrollments(code) on delete cascade,
  lesson_id text not null,
  kind text,
  text text,
  audio_path text,
  score text,
  feedback text,
  created_at timestamptz not null default now(),
  graded_at timestamptz
);
alter table public.i65_cohorts enable row level security;
alter table public.i65_enrollments enable row level security;
alter table public.i65_lesson_progress enable row level security;
alter table public.i65_submissions enable row level security;
drop policy if exists i65_t_cohorts on public.i65_cohorts;
create policy i65_t_cohorts on public.i65_cohorts for all to authenticated using (public.i65_is_teacher()) with check (public.i65_is_teacher());
drop policy if exists i65_t_enroll on public.i65_enrollments;
create policy i65_t_enroll on public.i65_enrollments for all to authenticated using (public.i65_is_teacher()) with check (public.i65_is_teacher());
drop policy if exists i65_t_prog on public.i65_lesson_progress;
create policy i65_t_prog on public.i65_lesson_progress for all to authenticated using (public.i65_is_teacher()) with check (public.i65_is_teacher());
drop policy if exists i65_t_subs on public.i65_submissions;
create policy i65_t_subs on public.i65_submissions for all to authenticated using (public.i65_is_teacher()) with check (public.i65_is_teacher());

create or replace function public.i65_course_login(p_code text) returns json
language plpgsql stable security definer set search_path = public as $$
declare e record; c record;
begin
  select * into e from i65_enrollments where code = upper(trim(p_code)) and active;
  if not found then return json_build_object('valid', false); end if;
  select * into c from i65_cohorts where id = e.cohort_id;
  return json_build_object('valid', true, 'student_name', e.student_name,
    'cohort', json_build_object('id', c.id, 'name', c.name, 'schedule', c.schedule, 'meet_link', c.meet_link, 'unlocked_weeks', c.unlocked_weeks));
end $$;

create or replace function public.i65_course_state(p_code text) returns json
language plpgsql stable security definer set search_path = public as $$
declare k text := upper(trim(p_code));
begin
  if not exists (select 1 from i65_enrollments where code = k and active) then raise exception 'Mã lớp không hợp lệ'; end if;
  return json_build_object(
    'progress', coalesce((select json_agg(p) from i65_lesson_progress p where p.code = k), '[]'::json),
    'subs', coalesce((select json_agg(json_build_object('id', s.id, 'lesson_id', s.lesson_id, 'kind', s.kind, 'text', s.text,
              'score', s.score, 'feedback', s.feedback, 'created_at', s.created_at) order by s.created_at desc)
             from i65_submissions s where s.code = k), '[]'::json));
end $$;

create or replace function public.i65_mark_lesson(p_code text, p_lesson text, p_score int) returns void
language plpgsql security definer set search_path = public as $$
declare k text := upper(trim(p_code));
begin
  if not exists (select 1 from i65_enrollments where code = k and active) then raise exception 'Mã lớp không hợp lệ'; end if;
  insert into i65_lesson_progress(code, lesson_id, practice_score) values (k, p_lesson, p_score)
  on conflict (code, lesson_id) do update set practice_score = coalesce(excluded.practice_score, i65_lesson_progress.practice_score);
end $$;

create or replace function public.i65_submit_homework(p_code text, p_lesson text, p_kind text, p_text text, p_audio text) returns uuid
language plpgsql security definer set search_path = public as $$
declare k text := upper(trim(p_code)); nid uuid;
begin
  if not exists (select 1 from i65_enrollments where code = k and active) then raise exception 'Mã lớp không hợp lệ'; end if;
  insert into i65_submissions(code, lesson_id, kind, text, audio_path) values (k, p_lesson, p_kind, left(p_text, 20000), p_audio) returning id into nid;
  return nid;
end $$;

grant execute on function public.i65_course_login(text) to anon, authenticated;
grant execute on function public.i65_course_state(text) to anon, authenticated;
grant execute on function public.i65_mark_lesson(text, text, int) to anon, authenticated;
grant execute on function public.i65_submit_homework(text, text, text, text, text) to anon, authenticated;

insert into storage.buckets (id, name, public) values ('i65-homework', 'i65-homework', false) on conflict (id) do nothing;
drop policy if exists i65_hw_upload on storage.objects;
create policy i65_hw_upload on storage.objects for insert to anon, authenticated
with check (bucket_id = 'i65-homework' and exists (select 1 from public.i65_enrollments e where e.code = (storage.foldername(name))[1] and e.active));
drop policy if exists i65_hw_read on storage.objects;
create policy i65_hw_read on storage.objects for select to authenticated using (bucket_id = 'i65-homework' and public.i65_is_teacher());

-- Quyền bảng cho người đã đăng nhập (RLS ở trên vẫn chỉ cho giáo viên trong i65_teachers)
grant select, insert, update, delete on public.i65_access_codes, public.i65_placement_attempts, public.i65_cohorts, public.i65_enrollments, public.i65_lesson_progress, public.i65_submissions to authenticated;
