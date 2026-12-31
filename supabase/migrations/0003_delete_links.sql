-- Additive only: no existing row is changed or removed.
alter table public.wishes add column if not exists delete_hash text; -- older greetings stay null (no delete link)
grant delete on public.wishes, public.quizzes to service_role;      -- quiz_responses go with their quiz (cascade)
