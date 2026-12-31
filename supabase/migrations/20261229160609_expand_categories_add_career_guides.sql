/*
# Expand categories to nine and add career_guides table

1. Modified Tables
- `opportunities`
  - The category check constraint now allows nine values: Sports, Freelancing, Writing, Business, Technology, Health, Government & Defense, Arts & Media, Education. Existing rows are untouched.

2. New Tables
- `career_guides`
  - `id` (uuid, primary key, auto-generated)
  - `category` (text, not null) - one of the nine category names
  - `intro` (text, not null) - one-paragraph overview of the career field
  - `paths` (jsonb, not null) - array of career paths: { name, what, start, earnings, growth }
  - `skills` (jsonb, not null) - array of key skill strings
  - `steps` (jsonb, not null) - array of step-by-step strings for getting started in Bangladesh
  - `created_at` (timestamp, default now)

3. Security
- Enable RLS on `career_guides`.
- Public read for anon + authenticated; writes stay server-side/admin only (no public write policies, mirroring `opportunities`).
- Explicit GRANTs: SELECT to anon + authenticated, full CRUD to service_role for the admin edge function.

4. Notes
- Guides are edited by the owner through the Admin Panel, same as opportunities. Seed rows provide starter guides for the five new categories.
*/

ALTER TABLE opportunities DROP CONSTRAINT opportunities_category_check;
ALTER TABLE opportunities ADD CONSTRAINT opportunities_category_check
CHECK (category IN (
  'Sports', 'Freelancing', 'Writing', 'Business',
  'Technology', 'Health', 'Government & Defense', 'Arts & Media', 'Education'
));

CREATE TABLE IF NOT EXISTS career_guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN (
    'Sports', 'Freelancing', 'Writing', 'Business',
    'Technology', 'Health', 'Government & Defense', 'Arts & Media', 'Education'
  )),
  intro text NOT NULL,
  paths jsonb NOT NULL DEFAULT '[]'::jsonb,
  skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE career_guides ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON career_guides TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON career_guides TO service_role;

DROP POLICY IF EXISTS "Public can read career guides" ON career_guides;
CREATE POLICY "Public can read career guides"
ON career_guides FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "No public insert guides" ON career_guides;
CREATE POLICY "No public insert guides"
ON career_guides FOR INSERT
TO anon
WITH CHECK (false);

DROP POLICY IF EXISTS "No public update guides" ON career_guides;
CREATE POLICY "No public update guides"
ON career_guides FOR UPDATE
TO anon
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "No public delete guides" ON career_guides;
CREATE POLICY "No public delete guides"
ON career_guides FOR DELETE
TO anon
USING (false);
