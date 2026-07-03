CREATE TABLE IF NOT EXISTS website_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  county text,
  relationship_to_individual text,
  individual_age text,
  current_situation text,
  waiver_status text,
  interested_in text[],
  source text DEFAULT 'website',
  notes text,
  contacted boolean DEFAULT false,
  contacted_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE website_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "leads_insert_public" ON website_leads;
CREATE POLICY "leads_insert_public"
  ON website_leads FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "leads_read_staff" ON website_leads;
CREATE POLICY "leads_read_staff"
  ON website_leads FOR SELECT
  USING (true);
