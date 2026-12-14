create table public.cards (
  id uuid primary key,
  oracle_id uuid not null,
  set_id uuid not null references public.sets (id),
  collector_number text not null,
  lang text not null default 'en',
  layout text not null,
  name text not null,
  rarity text not null,
  cmc numeric not null,
  mana_cost text,
  type_line text,
  oracle_text text,
  flavor_text text,
  power text,
  toughness text,
  loyalty text,
  defense text,
  colors text[] not null default '{}',
  color_identity text[] not null default '{}',
  keywords text[] not null default '{}',
  produced_mana text[] not null default '{}',
  finishes text[] not null default '{}',
  games text[] not null default '{}',
  frame_effects text[] not null default '{}',
  promo_types text[] not null default '{}',
  border_color text,
  frame text,
  security_stamp text,
  artist text,
  illustration_id uuid,
  crop text,
  art_crop text,
  scryfall_uri text,
  unique (set_id, collector_number, lang)
);

create extension if not exists pg_trgm with schema extensions;

create index cards_oracle_id_idx on public.cards (oracle_id);
create index cards_name_trgm_idx on public.cards using gin (name extensions.gin_trgm_ops);

alter table public.cards enable row level security;

grant select, insert, update, delete on table public.cards to service_role;
