create table public.card_faces (
  card_id uuid not null references public.cards (id) on delete cascade,
  face_index smallint not null,
  name text not null,
  mana_cost text,
  type_line text,
  oracle_text text,
  flavor_text text,
  colors text[] not null default '{}',
  color_indicator text[] not null default '{}',
  power text,
  toughness text,
  loyalty text,
  defense text,
  artist text,
  illustration_id uuid,
  crop text,
  art_crop text,
  primary key (card_id, face_index)
);

alter table public.card_faces enable row level security;

grant select, insert, update, delete on table public.card_faces to service_role;
