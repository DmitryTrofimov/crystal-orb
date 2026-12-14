create table public.collection_cards (
  id uuid primary key default gen_random_uuid(),
  card_id uuid not null references public.cards (id),
  finish text not null default 'nonfoil'
    check (finish in ('nonfoil', 'foil', 'etched')),
  condition text not null default 'near_mint'
    check (condition in ('near_mint', 'lightly_played', 'moderately_played', 'heavily_played', 'damaged')),
  is_signed boolean not null default false,
  is_altered boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index collection_cards_card_id_idx on public.collection_cards (card_id);

alter table public.collection_cards enable row level security;

grant select, insert, update, delete on table public.collection_cards to service_role;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger collection_cards_set_updated_at
before update on public.collection_cards
for each row
execute function public.set_updated_at();