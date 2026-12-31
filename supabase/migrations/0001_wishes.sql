create table public.wishes (
  id text primary key check (id ~ '^[A-Za-z0-9_-]{22}$'),
  sender_name text not null check (char_length(sender_name) between 1 and 40),
  recipient_name text not null check (char_length(recipient_name) between 1 and 40),
  relationship text not null,
  message text not null check (char_length(message) between 1 and 600),
  theme text not null check (theme in ('midnight','starlight','minimal','romantic','dreamy')),
  created_at timestamptz not null default now()
);
-- RLS on with no policies: browsers cannot read or write. Only the server (service role) can.
alter table public.wishes enable row level security;

create table public.rate_limits (
  bucket text primary key,
  window_start timestamptz not null default now(),
  hits int not null default 1
);
alter table public.rate_limits enable row level security;

create function public.hit_rate_limit(p_bucket text, p_max int, p_seconds int)
returns boolean language sql security definer set search_path = '' as $$
  insert into public.rate_limits as r (bucket) values (p_bucket)
  on conflict (bucket) do update set
    hits = case when r.window_start < now() - make_interval(secs => p_seconds) then 1 else r.hits + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_seconds) then now() else r.window_start end
  returning hits <= p_max;
$$;
revoke execute on function public.hit_rate_limit(text,int,int) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text,int,int) to service_role;
grant select, insert on public.wishes to service_role;
