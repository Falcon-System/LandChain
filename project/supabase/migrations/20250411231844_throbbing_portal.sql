/*
  # Create land records schema

  1. New Tables
    - `land_records`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `plot_number` (text)
      - `location` (text)
      - `size` (numeric)
      - `coordinates` (text)
      - `document_url` (text)
      - `tx_hash` (text)
      - `block_number` (text)
      - `status` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `land_records` table
    - Add policies for authenticated users to:
      - Read their own records
      - Create new records
      - Update their own records
*/

CREATE TABLE IF NOT EXISTS land_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  plot_number text NOT NULL,
  location text NOT NULL,
  size numeric NOT NULL,
  coordinates text NOT NULL,
  document_url text,
  tx_hash text,
  block_number text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE land_records ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own records
CREATE POLICY "Users can read own records"
  ON land_records
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow users to create records
CREATE POLICY "Users can create records"
  ON land_records
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own records
CREATE POLICY "Users can update own records"
  ON land_records
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_land_records_updated_at
  BEFORE UPDATE
  ON land_records
  FOR EACH ROW
  EXECUTE PROCEDURE update_updated_at_column();