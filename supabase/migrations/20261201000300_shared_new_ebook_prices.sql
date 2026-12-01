-- Shared USD checkout price for the three new releases.
-- GHS prices are displayed by src/data/books.js; Paystack owns GHS checkout.
update public.ebooks
set price_cents = 1140
where currency = 'usd'
  and id in (
    'last-new-things-gods-end-time-weapons',
    'liminality-navigating-limits-and-potentials',
    'wounded-shepherds-hungry-sheep-and-the-wolves-party'
  );
