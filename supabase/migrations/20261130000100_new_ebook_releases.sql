-- The PDFs must be uploaded to the private ebooks bucket before activation.
-- Africa uses separate Paystack product links; these are the USD Stripe prices.
insert into public.ebooks (
  id, title, description, price_cents, currency,
  storage_bucket, storage_path, delivery_type, external_download_url, active
) values
  (
    'liminality-navigating-limits-and-potentials',
    'Liminality: Navigating Limits And Potentials',
    'How to live, learn, pray and grow in the in-between seasons of life — when the old chapter has closed and the new one has not yet opened.',
    1350, 'usd', 'ebooks',
    'liminality-navigating-limits-and-potentials.pdf', 'storage', null, true
  ),
  (
    'wounded-shepherds-hungry-sheep-and-the-wolves-party',
    'Wounded Shepherds, Hungry Sheep, And The Wolves Party',
    'A Pastoral Care & Self-Care guide for pastors, church leaders, caregivers — and those who love them — on the journey from wounded to whole.',
    1450, 'usd', 'ebooks',
    'wounded-shepherds-hungry-sheep-and-the-wolves-party.pdf', 'storage', null, true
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
