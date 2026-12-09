-- Add database tables used by Blog, Portfolio, and admin image uploads.
-- Safe for an existing InfinityFree database; it does not alter existing rows.

CREATE TABLE IF NOT EXISTS uploaded_files (
  id INT UNSIGNED AUTO_INCREMENT NOT NULL,
  relative_path VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255) DEFAULT '' NOT NULL,
  mime_type VARCHAR(120) DEFAULT '' NOT NULL,
  size_bytes INT DEFAULT 0 NOT NULL,
  uploadable_type VARCHAR(40) DEFAULT '' NOT NULL,
  uploadable_id INT DEFAULT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  INDEX idx_uploaded_files_uploadable (uploadable_type, uploadable_id),
  INDEX idx_uploaded_files_created (created_at),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id INT AUTO_INCREMENT NOT NULL,
  slug VARCHAR(120) NOT NULL,
  title VARCHAR(120) NOT NULL,
  excerpt LONGTEXT NOT NULL,
  cover_image VARCHAR(255) DEFAULT '' NOT NULL,
  cover_image_alt VARCHAR(255) DEFAULT '' NOT NULL,
  body LONGTEXT NOT NULL,
  icon VARCHAR(40) DEFAULT 'pen-line' NOT NULL,
  category VARCHAR(40) NOT NULL,
  sort_order INT DEFAULT 0 NOT NULL,
  is_published TINYINT DEFAULT 0 NOT NULL,
  status VARCHAR(20) DEFAULT 'draft' NOT NULL,
  author_name VARCHAR(120) DEFAULT '' NOT NULL,
  author_role VARCHAR(120) DEFAULT '' NOT NULL,
  author_avatar VARCHAR(255) DEFAULT '' NOT NULL,
  meta_title VARCHAR(160) DEFAULT '' NOT NULL,
  meta_description VARCHAR(320) DEFAULT '' NOT NULL,
  meta_keywords VARCHAR(255) DEFAULT '' NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  UNIQUE INDEX uniq_blog_posts_slug (slug),
  INDEX idx_blog_posts_slug (slug),
  INDEX idx_blog_posts_status (status),
  INDEX idx_blog_posts_published (is_published),
  INDEX idx_blog_posts_category (category),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS case_studies (
  id INT AUTO_INCREMENT NOT NULL,
  slug VARCHAR(120) NOT NULL,
  title VARCHAR(120) NOT NULL,
  excerpt LONGTEXT NOT NULL,
  cover_image VARCHAR(255) DEFAULT '' NOT NULL,
  cover_image_alt VARCHAR(255) DEFAULT '' NOT NULL,
  body LONGTEXT NOT NULL,
  icon VARCHAR(40) DEFAULT 'code2' NOT NULL,
  project_type VARCHAR(80) NOT NULL,
  sort_order INT DEFAULT 0 NOT NULL,
  is_published TINYINT DEFAULT 0 NOT NULL,
  status VARCHAR(20) DEFAULT 'draft' NOT NULL,
  testimonial_id INT DEFAULT NULL,
  client_company VARCHAR(120) DEFAULT '' NOT NULL,
  client_name VARCHAR(120) DEFAULT '' NOT NULL,
  client_role VARCHAR(120) DEFAULT '' NOT NULL,
  client_website VARCHAR(255) DEFAULT '' NOT NULL,
  challenge LONGTEXT NOT NULL,
  solution LONGTEXT NOT NULL,
  results LONGTEXT NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  UNIQUE INDEX uniq_case_studies_slug (slug),
  INDEX idx_case_studies_slug (slug),
  INDEX idx_case_studies_status (status),
  INDEX idx_case_studies_published (is_published),
  INDEX idx_case_studies_project_type (project_type),
  PRIMARY KEY (id)
);

-- Pricing tables (added by Mir Talal)
CREATE TABLE IF NOT EXISTS pricing_plans (
  id INT UNSIGNED AUTO_INCREMENT NOT NULL,
  plan_key VARCHAR(120) NOT NULL,
  service_type VARCHAR(20) NOT NULL,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(500) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  price_label VARCHAR(40) DEFAULT '' NOT NULL,
  price_interval VARCHAR(40) NOT NULL,
  alternate_price VARCHAR(120) DEFAULT '' NOT NULL,
  badge VARCHAR(40) DEFAULT '' NOT NULL,
  features_heading VARCHAR(100) NOT NULL,
  features JSON NOT NULL,
  cta_label VARCHAR(80) NOT NULL,
  cta_href VARCHAR(255) NOT NULL,
  featured TINYINT DEFAULT 0 NOT NULL,
  sort_order INT DEFAULT 0 NOT NULL,
  is_published TINYINT DEFAULT 1 NOT NULL,
  details TEXT DEFAULT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'USD',
  original_price DECIMAL(10, 2) DEFAULT NULL,
  icon VARCHAR(40) NOT NULL DEFAULT 'zap',
  min_billable_hours INT DEFAULT NULL,
  estimated_hours INT DEFAULT NULL,
  is_active TINYINT(1) DEFAULT 1 NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  UNIQUE INDEX uniq_pricing_plans_key (plan_key),
  INDEX idx_pricing_plans_order (sort_order),
  INDEX idx_pricing_plans_type (service_type),
  INDEX idx_pricing_plans_active (is_active),
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS pricing_settings (
  id INT NOT NULL,
  default_currency VARCHAR(3) DEFAULT 'USD' NOT NULL,
  currency_format VARCHAR(16) DEFAULT 'symbol' NOT NULL,
  website_visible TINYINT DEFAULT 1 NOT NULL,
  hourly_visible TINYINT DEFAULT 1 NOT NULL,
  website_heading VARCHAR(180) NOT NULL,
  website_description TEXT NOT NULL,
  hourly_heading VARCHAR(180) NOT NULL,
  hourly_description TEXT NOT NULL,
  default_cta_label VARCHAR(80) NOT NULL,
  default_cta_href VARCHAR(255) DEFAULT '/contact' NOT NULL,
  disclaimer TEXT DEFAULT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (id)
);

-- Seed pricing plans only if the table is empty
INSERT INTO pricing_plans (plan_key, service_type, name, description, price, price_label, price_interval, alternate_price, badge, features_heading, features, cta_label, cta_href, featured, sort_order, is_published, created_at, updated_at)
SELECT * FROM (
  SELECT 'starter-plan' AS plan_key, 'website' AS service_type, 'Starter Plan' AS name, 'Essential tools for small businesses.' AS description, 199 AS price, '' AS price_label, '/ month' AS price_interval, '' AS alternate_price, '' AS badge, 'Plan includes:' AS features_heading, '["POS system","Inventory management","Sales analytics","Customer management","Standard support"]' AS features, 'Get Started' AS cta_label, '/contact' AS cta_href, 0 AS featured, 10 AS sort_order, 1 AS is_published, '2026-12-04 01:00:00' AS created_at, '2026-12-04 01:00:00' AS updated_at
  UNION ALL SELECT 'professional-plan', 'website', 'Professional Plan', 'For growing businesses ready to scale.', 499, '', '/ month', '', 'Most Popular', 'Plan includes:', '["Everything in Starter","Online ordering platform","Warehouse management","Advanced analytics","Priority support"]', 'Choose Professional', '/contact', 1, 20, 1, '2026-12-04 01:00:00', '2026-12-04 01:00:00'
  UNION ALL SELECT 'enterprise-plan', 'website', 'Enterprise Plan', 'Advanced solutions for larger businesses.', 999, '$999+', '/ month', '', '', 'Plan includes:', '["Everything in Professional","Unlimited branch management","Custom software integrations","Advanced business intelligence","Premium 24/7 support"]', 'Contact Sales', '/contact', 0, 30, 1, '2026-12-04 01:00:00', '2026-12-04 01:00:00'
  UNION ALL SELECT 'basic-hourly', 'hourly', 'Basic Hourly Plan', 'Perfect for small tasks and basic technical assistance.', 15, '', '/ hour', '', '', 'Plan includes:', '["Basic website updates","Bug fixes","Minor UI improvements","Basic technical support","Email assistance"]', 'Book Now', '/contact', 0, 40, 1, '2026-12-04 01:00:00', '2026-12-04 01:00:00'
  UNION ALL SELECT 'professional-hourly', 'hourly', 'Professional Hourly Plan', 'Ideal for growing businesses requiring professional development.', 30, '', '/ hour', '', 'Popular', 'Plan includes:', '["Full-stack development","Website customization","API integrations","Database management","Performance optimization","Priority support"]', 'Book Professional', '/contact', 1, 50, 1, '2026-12-04 01:00:00', '2026-12-04 01:00:00'
  UNION ALL SELECT 'expert-hourly', 'hourly', 'Expert Hourly Plan', 'Advanced technical solutions for complex business requirements.', 50, '', '/ hour', '', '', 'Plan includes:', '["Custom software development","Advanced system integrations","Architecture planning","Security optimization","Dedicated developer","Priority project handling"]', 'Hire an Expert', '/contact', 0, 60, 1, '2026-12-04 01:00:00', '2026-12-04 01:00:00'
) AS new_plans
WHERE NOT EXISTS (SELECT 1 FROM pricing_plans LIMIT 1);

-- Seed pricing settings only if the table is empty
INSERT INTO pricing_settings (id, default_currency, currency_format, website_visible, hourly_visible, website_heading, website_description, hourly_heading, hourly_description, default_cta_label, default_cta_href, disclaimer, updated_at)
SELECT 1, 'USD', 'symbol', 1, 1, 'Plans for Every Stage of Your Business', 'Choose the business management plan that fits your operation, or switch to hourly development services.', 'Plans for Every Stage of Your Business', 'Choose the business management plan that fits your operation, or switch to hourly development services.', 'Get Started', '/contact', '', '2026-12-04 02:00:00'
WHERE NOT EXISTS (SELECT 1 FROM pricing_settings LIMIT 1);
