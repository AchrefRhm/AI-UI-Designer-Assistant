/*
  # AI UI Designer Platform Schema

  ## Overview
  This migration creates the database structure for an AI UI Designer Assistant platform
  where users can generate, save, and manage UI designs powered by AI suggestions.

  ## New Tables
  
  ### `designs`
  Stores user-generated UI designs with AI suggestions
  - `id` (uuid, primary key) - Unique identifier for each design
  - `user_id` (uuid) - Reference to auth.users (optional for demo)
  - `title` (text) - Design project title
  - `description` (text) - User's app idea description
  - `layout` (jsonb) - Generated layout structure
  - `components` (jsonb) - Recommended components list
  - `color_palette` (jsonb) - Generated color scheme
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `design_history`
  Tracks iterations and versions of designs
  - `id` (uuid, primary key) - Unique identifier
  - `design_id` (uuid) - Reference to designs table
  - `version` (integer) - Version number
  - `snapshot` (jsonb) - Complete design snapshot
  - `created_at` (timestamptz) - Version creation time

  ## Security
  - Enable RLS on all tables
  - Public read access for demo purposes
  - Authenticated users can create and manage their own designs
  - Anonymous users can create designs without persistence
*/

-- Create designs table
CREATE TABLE IF NOT EXISTS designs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'Untitled Design',
  description text NOT NULL,
  layout jsonb DEFAULT '[]'::jsonb,
  components jsonb DEFAULT '[]'::jsonb,
  color_palette jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create design_history table
CREATE TABLE IF NOT EXISTS design_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  design_id uuid REFERENCES designs(id) ON DELETE CASCADE NOT NULL,
  version integer NOT NULL DEFAULT 1,
  snapshot jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_history ENABLE ROW LEVEL SECURITY;

-- Designs policies
CREATE POLICY "Anyone can view designs"
  ON designs FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create designs"
  ON designs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own designs"
  ON designs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own designs"
  ON designs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Design history policies
CREATE POLICY "Anyone can view design history"
  ON design_history FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can create history"
  ON design_history FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM designs
      WHERE designs.id = design_history.design_id
      AND designs.user_id = auth.uid()
    )
  );

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_designs_user_id ON designs(user_id);
CREATE INDEX IF NOT EXISTS idx_designs_created_at ON designs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_design_history_design_id ON design_history(design_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for designs table
DROP TRIGGER IF EXISTS update_designs_updated_at ON designs;
CREATE TRIGGER update_designs_updated_at
  BEFORE UPDATE ON designs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();