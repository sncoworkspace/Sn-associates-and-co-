-- Synthetic local development data only. Never apply this fixture to a remote database.
INSERT OR IGNORE INTO service_categories (id, slug, name, display_order)
VALUES ('fixture-category', 'fixture-category', 'Fixture Category', 1);
INSERT OR IGNORE INTO services
  (id, slug, category_id, name, description, applicable_clients, fees, status, display_order)
VALUES
  ('fixture-service', 'fixture-service', 'fixture-category', 'Fixture Service',
   'Synthetic service for local API checks.', '["Businesses"]', 'Custom', 'Active', 1);
