-- Back up the database before applying this upgrade.
-- Run once against the same database used by the live API.
ALTER TABLE country_markets
    ADD currency VARCHAR(3) NOT NULL DEFAULT 'USD',
    ADD market_status VARCHAR(20) NOT NULL DEFAULT 'active',
    ADD market_launch_date DATE DEFAULT NULL,
    ADD revenue DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    ADD customers INT UNSIGNED NOT NULL DEFAULT 0,
    ADD target_customers INT UNSIGNED NOT NULL DEFAULT 0,
    ADD growth_rate DECIMAL(5,2) NOT NULL DEFAULT 0.00;

UPDATE country_markets
SET region = CASE
    WHEN LOWER(name) IN ('usa', 'united states', 'canada', 'mexico', 'cuba', 'jamaica', 'haiti', 'bahamas') THEN 'North America'
    WHEN LOWER(name) IN ('guatemala', 'belize', 'honduras', 'el salvador', 'nicaragua', 'costa rica', 'panama') THEN 'Central America'
    WHEN LOWER(name) IN ('brazil', 'argentina', 'chile', 'colombia') THEN 'South America'
    WHEN LOWER(name) IN ('france', 'germany', 'netherlands', 'united kingdom', 'uk', 'switzerland') THEN 'Western Europe'
    WHEN LOWER(name) IN ('poland', 'ukraine', 'romania') THEN 'Eastern Europe'
    WHEN LOWER(name) IN ('norway', 'sweden', 'finland') THEN 'Northern Europe'
    WHEN LOWER(name) IN ('italy', 'spain', 'greece') THEN 'Southern Europe'
    WHEN LOWER(name) IN ('egypt', 'libya', 'morocco', 'algeria', 'nigeria', 'ghana', 'senegal', 'kenya', 'tanzania', 'ethiopia', 'cameroon', 'chad', 'gabon', 'south africa', 'namibia', 'botswana') THEN 'Africa'
    WHEN LOWER(name) IN ('saudi arabia', 'uae', 'iraq', 'iran', 'oman', 'bahrain', 'turkey') THEN 'Middle East'
    WHEN LOWER(name) IN ('kazakhstan', 'uzbekistan', 'kyrgyzstan', 'pakistan', 'india', 'bangladesh', 'nepal', 'china', 'japan', 'south korea', 'indonesia', 'malaysia', 'thailand', 'vietnam') THEN 'Asia'
    WHEN LOWER(name) IN ('australia', 'new zealand', 'fiji') THEN 'Oceania'
    ELSE region
END
WHERE LOWER(name) IN (
    'usa', 'united states', 'canada', 'mexico',
    'guatemala', 'belize', 'honduras', 'el salvador', 'nicaragua', 'costa rica', 'panama',
    'cuba', 'jamaica', 'haiti', 'bahamas', 'brazil', 'argentina', 'chile', 'colombia',
    'france', 'germany', 'netherlands', 'united kingdom', 'uk', 'switzerland',
    'poland', 'ukraine', 'romania', 'norway', 'sweden', 'finland', 'italy', 'spain', 'greece',
    'egypt', 'libya', 'morocco', 'algeria', 'nigeria', 'ghana', 'senegal', 'kenya', 'tanzania',
    'ethiopia', 'cameroon', 'chad', 'gabon', 'south africa', 'namibia', 'botswana',
    'saudi arabia', 'uae', 'iraq', 'iran', 'oman', 'bahrain', 'turkey',
    'kazakhstan', 'uzbekistan', 'kyrgyzstan', 'pakistan', 'india', 'bangladesh', 'nepal',
    'china', 'japan', 'south korea', 'indonesia', 'malaysia', 'thailand', 'vietnam',
    'australia', 'new zealand', 'fiji'
);
