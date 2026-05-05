-- TheCrowsNest - Increase material upload storage bucket limit to 75 MB.

UPDATE storage.buckets
SET file_size_limit = 75 * 1024 * 1024
WHERE id = 'thecrowsnest';
