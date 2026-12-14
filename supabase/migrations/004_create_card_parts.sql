create table public.card_parts (
  card_id uuid not null references public.cards (id) on delete cascade,
  part_index smallint not null,
  related_card_id uuid not null,
  component text not null,
  name text not null,
  type_line text not null,
  primary key (card_id, part_index)
);

create index card_parts_related_card_id_idx on public.card_parts (related_card_id);

alter table public.card_parts enable row level security;

grant select, insert, update, delete on table public.card_parts to service_role;
