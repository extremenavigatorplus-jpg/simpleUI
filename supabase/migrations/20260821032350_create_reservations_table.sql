/*
# Create reservations table (single-tenant, no auth)

1. New Tables
- `reservations`
  - `id` (uuid, primary key)
  - `name` (text, guest full name)
  - `email` (text, contact email)
  - `phone` (text, contact phone number)
  - `party_size` (int, number of guests)
  - `reservation_date` (date, requested dining date)
  - `reservation_time` (text, requested time slot)
  - `special_requests` (text, optional notes/dietary needs)
  - `status` (text, default 'pending' — pending/confirmed/cancelled)
  - `created_at` (timestamptz, when the request was submitted)

2. Security
- Enable RLS on `reservations`.
- Allow anon + authenticated INSERT so any website visitor can request a booking.
- Allow anon + authenticated SELECT so the site can show a confirmation.
  (No UPDATE/DELETE from the frontend — staff manage reservations server-side.)
*/

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  party_size int NOT NULL DEFAULT 2,
  reservation_date date NOT NULL,
  reservation_time text NOT NULL,
  special_requests text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_reservations" ON reservations;
CREATE POLICY "anon_insert_reservations" ON reservations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_reservations" ON reservations;
CREATE POLICY "anon_select_reservations" ON reservations FOR SELECT
  TO anon, authenticated USING (true);
