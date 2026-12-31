-- Short greeting ids (older 22-character ids stay valid)
alter table public.wishes drop constraint wishes_id_check;
alter table public.wishes add constraint wishes_id_check check (id ~ '^([A-Za-z0-9]{10}|[A-Za-z0-9_-]{22})$');

create table public.future_letters (
  id text primary key, sender_name text not null check (char_length(sender_name) <= 40),
  responses jsonb not null, created_at timestamptz not null default now()
);
create table public.wish_jar (
  id uuid primary key default gen_random_uuid(),
  author_name text check (char_length(author_name) <= 40),
  category text not null,
  message text not null check (char_length(message) between 1 and 200),
  visibility text not null default 'public' check (visibility = 'public'), -- private wishes never leave the device
  moderation_status text not null default 'pending' check (moderation_status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create table public.jar_reports (
  wish_id uuid not null references public.wish_jar(id) on delete cascade,
  bucket text not null, primary key (wish_id, bucket)
);
create table public.quizzes (
  id text primary key, creator_name text not null check (char_length(creator_name) <= 40),
  questions jsonb not null, settings jsonb not null, owner_hash text not null,
  created_at timestamptz not null default now()
);
create table public.quiz_responses (
  id uuid primary key default gen_random_uuid(),
  quiz_id text not null references public.quizzes(id) on delete cascade,
  respondent_name text not null check (char_length(respondent_name) <= 40),
  answers jsonb not null, score int not null check (score between 0 and 5),
  created_at timestamptz not null default now()
);
create index on public.quiz_responses (quiz_id, created_at desc);

alter table public.future_letters enable row level security;
alter table public.wish_jar enable row level security;
alter table public.jar_reports enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_responses enable row level security;
grant select, insert on public.future_letters, public.quizzes, public.quiz_responses to service_role;
grant select, insert, update on public.wish_jar to service_role;
grant select, insert on public.jar_reports to service_role;

create function public.random_wishes(p_limit int, p_exclude uuid[])
returns table (id uuid, category text, message text) language sql security definer set search_path = '' as $$
  select w.id, w.category, w.message from public.wish_jar w
  where w.moderation_status = 'approved' and w.visibility = 'public' and not (w.id = any(p_exclude))
  order by random() limit least(p_limit, 24);
$$;
-- Three reports from different networks send a wish back to review.
create function public.report_wish(p_id uuid, p_bucket text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  insert into public.jar_reports values (p_id, p_bucket) on conflict do nothing;
  if found and (select count(*) from public.jar_reports r where r.wish_id = p_id) = 3 then
    update public.wish_jar set moderation_status = 'pending' where id = p_id;
  end if;
end $$;
revoke execute on function public.random_wishes(int,uuid[]), public.report_wish(uuid,text) from public, anon, authenticated;
grant execute on function public.random_wishes(int,uuid[]), public.report_wish(uuid,text) to service_role;
