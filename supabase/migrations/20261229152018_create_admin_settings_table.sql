/*
# Create admin_settings table for admin panel password verification

1. New Tables
- `admin_settings`
  - `key` (text, primary key) - setting name, e.g. 'admin_password_hash'
  - `value` (text, not null) - SHA-256 hex hash of the admin password

2. Security
- Enable RLS on `admin_settings`.
- NO policies and NO grants for anon/authenticated/service_role at the Data API level: this table is only read by the admin edge function through the direct database connection using the service role, which bypasses RLS at the connection level for local queries. The public site and browsers can never read or write it.

3. Notes
- Stores the SHA-256 hex hash of the default admin password. The admin panel sends the plain password to the admin-api edge function, which hashes it and compares.
*/

CREATE TABLE IF NOT EXISTS admin_settings (
  key text PRIMARY KEY,
  value text NOT NULL
);

ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

INSERT INTO admin_settings (key, value)
VALUES
  ('admin_password_hash', encode(sha256(convert_to('knowyourself2027', 'utf8')), 'hex'))
ON CONFLICT (key) DO NOTHING;
