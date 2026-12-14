create table public.sets (
  id uuid primary key,
  name text not null,
  code text not null unique,
  released_at date,
  card_count integer not null,
  set_type text not null,
  scryfall_uri text,
  icon_svg_uri text
);

alter table public.sets enable row level security;

grant select, insert, update, delete on table public.sets to service_role;
