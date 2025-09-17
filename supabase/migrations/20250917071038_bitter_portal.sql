/*
  # Create applications table for Prime Wave Hiring Portal

  1. New Tables
    - `applications`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `age` (integer, required)
      - `location` (text, required) 
      - `languages` (text, required)
      - `email` (text, required, unique)
      - `phone` (text, required)
      - `project_link` (text, required)
      - `project_description` (text, required)
      - `why_hire_reason` (text, required)
      - `passport_pictures` (text array for storing file URLs)
      - `status` (text, default 'Under Review')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
      
  2. Security
    - Enable RLS on `applications` table
    - Add policy for public insert (form submissions)
    - Add policy for authenticated admin access
*/

CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  age integer NOT NULL CHECK (age >= 16 AND age <= 100),
  location text NOT NULL,
  languages text NOT NULL,
  email text NOT NULL UNIQUE,
  phone text NOT NULL,
  project_link text NOT NULL,
  project_description text NOT NULL,
  why_hire_reason text NOT NULL,
  passport_pictures text[] DEFAULT '{}',
  status text DEFAULT 'Under Review' CHECK (status IN ('Under Review', 'Accepted', 'Rejected')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Allow public to insert applications (form submissions)
CREATE POLICY "Anyone can submit applications"
  ON applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users (admins) to view and update applications
CREATE POLICY "Admins can view all applications"
  ON applications
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can update application status"
  ON applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_applications_updated_at
    BEFORE UPDATE ON applications
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();