-- Back up the database before applying this update.
-- Clears bundled country flags; upload each flag from the Country Market admin.
UPDATE country_markets
SET flag_image = ''
WHERE flag_image LIKE '%/image/flags/%';
