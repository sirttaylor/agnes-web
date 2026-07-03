CREATE TABLE IF NOT EXISTS county_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  county text NOT NULL,
  organization_name text NOT NULL,
  resource_type text NOT NULL,
  description text,
  phone text,
  website text,
  address text,
  serves_counties text[],
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE county_resources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "county_resources_public_read" ON county_resources;
CREATE POLICY "county_resources_public_read"
  ON county_resources FOR SELECT
  USING (true);

INSERT INTO county_resources (
  county, organization_name, resource_type, description,
  phone, website, serves_counties, active
) VALUES
(
  'Statewide',
  'Georgia DBHDD',
  'State Agency',
  'Department of Behavioral Health and Developmental Disabilities. The primary state agency for IDD services in Georgia.',
  '404-657-2252',
  'https://dbhdd.georgia.gov',
  ARRAY['All Georgia Counties'],
  true
),
(
  'Statewide',
  'The Arc Georgia',
  'Advocacy Organization',
  'Advocacy organization for people with intellectual and developmental disabilities and their families.',
  '770-816-1212',
  'https://www.arcga.org',
  ARRAY['All Georgia Counties'],
  true
),
(
  'Statewide',
  'Georgia Council on Developmental Disabilities',
  'Advocacy Organization',
  'State council advocating for policies that support people with developmental disabilities.',
  '404-657-2126',
  'https://www.gcdd.org',
  ARRAY['All Georgia Counties'],
  true
),
(
  'Fulton',
  'Dolly''s Day Program',
  'Day Program',
  'DBHDD-certified adult day program supporting individuals with IDD in a warm community setting. Powered by Agnes CAG.',
  '',
  '',
  ARRAY['Fulton', 'DeKalb', 'Cobb', 'Clayton'],
  true
);
