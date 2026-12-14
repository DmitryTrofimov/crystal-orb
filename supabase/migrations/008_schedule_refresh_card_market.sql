create extension if not exists http with schema extensions;
create extension if not exists pg_cron with schema pg_catalog;

grant usage on schema cron to postgres;
grant all privileges on all tables in schema cron to postgres;

create or replace function public.refresh_card_market()
returns jsonb
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $$
declare
  batch_ids uuid[];
  payload jsonb;
  response extensions.http_response;
  print jsonb;
  prices jsonb;
  legalities jsonb;
  format_name text;
  format_status text;
  oracle uuid;
  seen_oracles uuid[] := '{}';
  fetched timestamptz := clock_timestamp();
  batch_index integer := 0;
  price_count integer := 0;
  legality_count integer := 0;
begin
  for batch_ids in
    select array_agg(id order by id)
    from (
      select
        id,
        (row_number() over (order by id) - 1) / 75 as batch
      from public.cards
    ) numbered
    group by batch
    order by batch
  loop
    if batch_index > 0 then
      perform pg_sleep(0.1);
    end if;
    batch_index := batch_index + 1;

    payload := jsonb_build_object(
      'identifiers',
      (
        select coalesce(jsonb_agg(jsonb_build_object('id', card_id)), '[]'::jsonb)
        from unnest(batch_ids) as card_id
      )
    );

    response := extensions.http(
      (
        'POST',
        'https://api.scryfall.com/cards/collection',
        array[
          extensions.http_header('Accept', 'application/json'),
          extensions.http_header('User-Agent', 'CrystalOrb/0.1')
        ],
        'application/json',
        payload::text
      )::extensions.http_request
    );

    if response.status is distinct from 200 then
      raise exception 'Scryfall collection failed: %', response.status;
    end if;

    for print in
      select value
      from jsonb_array_elements(coalesce(response.content::jsonb -> 'data', '[]'::jsonb))
    loop
      prices := coalesce(print -> 'prices', '{}'::jsonb);

      insert into public.card_prices (
        card_id, usd, usd_foil, usd_etched, eur, eur_foil, fetched_at
      )
      values (
        (print ->> 'id')::uuid,
        nullif(prices ->> 'usd', '')::numeric,
        nullif(prices ->> 'usd_foil', '')::numeric,
        nullif(prices ->> 'usd_etched', '')::numeric,
        nullif(prices ->> 'eur', '')::numeric,
        nullif(prices ->> 'eur_foil', '')::numeric,
        fetched
      )
      on conflict (card_id) do update set
        usd = excluded.usd,
        usd_foil = excluded.usd_foil,
        usd_etched = excluded.usd_etched,
        eur = excluded.eur,
        eur_foil = excluded.eur_foil,
        fetched_at = excluded.fetched_at;

      price_count := price_count + 1;

      if print ->> 'oracle_id' is null or print -> 'legalities' is null then
        continue;
      end if;

      oracle := (print ->> 'oracle_id')::uuid;
      if oracle = any (seen_oracles) then
        continue;
      end if;
      seen_oracles := array_append(seen_oracles, oracle);
      legalities := print -> 'legalities';

      for format_name, format_status in
        select key, value
        from jsonb_each_text(legalities)
      loop
        if format_status not in ('legal', 'not_legal', 'restricted', 'banned') then
          continue;
        end if;

        insert into public.card_legalities (oracle_id, format, status, fetched_at)
        values (oracle, format_name, format_status, fetched)
        on conflict (oracle_id, format) do update set
          status = excluded.status,
          fetched_at = excluded.fetched_at;

        legality_count := legality_count + 1;
      end loop;

      delete from public.card_legalities as legality
      where legality.oracle_id = oracle
        and not exists (
          select 1
          from jsonb_each_text(legalities) as current_format (format, status)
          where current_format.format = legality.format
            and current_format.status in ('legal', 'not_legal', 'restricted', 'banned')
        );
    end loop;
  end loop;

  return jsonb_build_object(
    'prices', price_count,
    'legalities', legality_count,
    'fetched_at', fetched
  );
end;
$$;

revoke all on function public.refresh_card_market() from public;
grant execute on function public.refresh_card_market() to service_role;

select cron.schedule(
  'refresh-card-market-daily',
  '0 12 * * *',
  $$select public.refresh_card_market();$$
);
