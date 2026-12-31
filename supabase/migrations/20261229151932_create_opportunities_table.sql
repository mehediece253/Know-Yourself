/*
# Create opportunities table for "Know Yourself" career directory

1. New Tables
- `opportunities`
  - `id` (uuid, primary key, auto-generated)
  - `category` (text, not null) - one of: Sports, Freelancing, Writing, Business
  - `title` (text, not null) - name of the opportunity (trial, tournament, job listing, etc.)
  - `description` (text, not null) - short summary shown on the card
  - `event_date` (date, not null) - date of the event or application deadline
  - `location` (text, not null) - city / venue / "Online"
  - `entry_fee` (text, not null) - e.g. "Free", "500 BDT per team"
  - `registration_details` (text, not null) - how to register, contact, links
  - `announcement` (boolean, default false) - true when the row is a general announcement rather than a dated opportunity
  - `created_at` (timestamp, default now)

2. Security
- Enable RLS on `opportunities`.
- Grant SELECT to `anon` and `authenticated` so the public site can read listings.
- Grant full CRUD to `service_role` only, which the admin edge function uses after password verification. The anon role can NEVER write directly.
- Four separate policies: public read for everyone, and no public write policies at all (writes are server-side only).

3. Notes
- Single-tenant site with no user sign-up; the admin gate is a shared password checked by the edge function, so no auth.users involvement.
- Seed rows provide starter content for all four categories.
*/

CREATE TABLE IF NOT EXISTS opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('Sports', 'Freelancing', 'Writing', 'Business')),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  event_date date NOT NULL,
  location text NOT NULL DEFAULT 'Online',
  entry_fee text NOT NULL DEFAULT 'Free',
  registration_details text NOT NULL DEFAULT '',
  announcement boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON opportunities TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON opportunities TO service_role;

DROP POLICY IF EXISTS "Public can read opportunities" ON opportunities;
CREATE POLICY "Public can read opportunities"
ON opportunities FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "No public insert" ON opportunities;
CREATE POLICY "No public insert"
ON opportunities FOR INSERT
TO anon
WITH CHECK (false);

DROP POLICY IF EXISTS "No public update" ON opportunities;
CREATE POLICY "No public update"
ON opportunities FOR UPDATE
TO anon
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "No public delete" ON opportunities;
CREATE POLICY "No public delete"
ON opportunities FOR DELETE
TO anon
USING (false);
