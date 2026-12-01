-- Upload and verify the PDF in the private ebooks bucket before activation.
-- Africa uses a separate GHS 20.00 Paystack product link.
insert into public.ebooks (
  id, title, description, price_cents, currency,
  storage_bucket, storage_path, delivery_type, external_download_url, active
) values (
  'last-new-things-gods-end-time-weapons',
  'Last New Things: God''s End-Time Weapons',
  'A clear, pastoral guide to discerning the season, living ready, and taking up the spiritual weapons of God''s end-time missions.',
  1400, 'usd', 'ebooks', 'last-new-things-gods-end-time-weapons.pdf',
  'storage', null, true
)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  price_cents = excluded.price_cents,
  currency = excluded.currency,
  storage_bucket = excluded.storage_bucket,
  storage_path = excluded.storage_path,
  delivery_type = excluded.delivery_type,
  external_download_url = excluded.external_download_url,
  active = excluded.active;
