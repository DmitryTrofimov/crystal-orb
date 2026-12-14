create table public.card_prices (
  card_id uuid primary key references public.cards (id) on delete cascade,
  usd numeric(10, 2),
  usd_foil numeric(10, 2),
  usd_etched numeric(10, 2),
  eur numeric(10, 2),
  eur_foil numeric(10, 2),
  fetched_at timestamptz not null default now()
);

alter table public.card_prices enable row level security;

grant select, insert, update, delete on table public.card_prices to service_role;
