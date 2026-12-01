-- Upload and verify the revised PDF in private Storage before applying.
-- A versioned path keeps previous files available without stale cached delivery.
update public.ebooks
set storage_bucket = 'ebooks',
    storage_path = 'liminality-navigating-limits-and-potentials-20261201.pdf',
    delivery_type = 'storage',
    external_download_url = null
where id = 'liminality-navigating-limits-and-potentials';
