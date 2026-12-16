create table if not exists public.image_generation_rate_limits (
  request_key text not null,
  usage_date date not null default (timezone('utc', now()))::date,
  request_count integer not null default 0,
  primary key (request_key, usage_date),
  constraint image_generation_rate_limits_request_key_length
    check (length(request_key) = 64),
  constraint image_generation_rate_limits_request_count_nonnegative
    check (request_count >= 0)
);

alter table public.image_generation_rate_limits enable row level security;
revoke all on public.image_generation_rate_limits from public, anon, authenticated;

create or replace function public.consume_image_generation_request(
  p_request_key text,
  p_limit integer
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  request_allowed boolean;
begin
  if length(p_request_key) <> 64 or p_limit < 1 or p_limit > 30 then
    raise exception 'Invalid generation rate-limit request.';
  end if;

  delete from public.image_generation_rate_limits
  where usage_date < (timezone('utc', now()))::date - 30;

  insert into public.image_generation_rate_limits as limits (
    request_key,
    usage_date,
    request_count
  )
  values (
    p_request_key,
    (timezone('utc', now()))::date,
    1
  )
  on conflict (request_key, usage_date)
  do update set request_count = limits.request_count + 1
  where limits.request_count < p_limit
  returning true into request_allowed;

  return coalesce(request_allowed, false);
end;
$$;

revoke all on function public.consume_image_generation_request(text, integer)
  from public, anon, authenticated;
grant execute on function public.consume_image_generation_request(text, integer)
  to service_role;
