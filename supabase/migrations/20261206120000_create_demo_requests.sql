/*
# Create demo_requests table (single-tenant, no auth)

1. New Tables
- `demo_requests` stores fleet maintenance demo requests.
2. Security
- Enable RLS on `demo_requests`.
- Allow anon and authenticated INSERT only.
- No SELECT/UPDATE/DELETE policies.
*/

CREATE TABLE IF NOT EXISTS demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  terminals integer NOT NULL,
  fleet_size integer NOT NULL,
  current_process text NOT NULL,
  additional_requirements text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_demo_request" ON demo_requests;
CREATE POLICY "anon_insert_demo_request"
ON demo_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
