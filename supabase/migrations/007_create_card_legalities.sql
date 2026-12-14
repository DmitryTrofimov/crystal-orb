create table public.card_legalities (
  oracle_id uuid not null,
  format text not null,
  status text not null
    check (status in ('legal', 'not_legal', 'restricted', 'banned')),
  fetched_at timestamptz not null default now(),
  primary key (oracle_id, format)
);

create index card_legalities_format_status_idx on public.card_legalities (format, status);

alter table public.card_legalities enable row level security;

grant select, insert, update, delete on table public.card_legalities to service_role;
