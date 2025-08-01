-- Create muted_accounts table for social media mute functionality
CREATE TABLE IF NOT EXISTS muted_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  muted_by_user_id uuid REFERENCES auth.users NOT NULL,
  muted_user_id uuid REFERENCES auth.users NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(muted_by_user_id, muted_user_id)
);

-- Enable Row Level Security
ALTER TABLE muted_accounts ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can read their own muted accounts"
  ON muted_accounts
  FOR SELECT
  TO authenticated
  USING (auth.uid() = muted_by_user_id);

CREATE POLICY "Users can mute other users"
  ON muted_accounts
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = muted_by_user_id);

CREATE POLICY "Users can unmute other users"
  ON muted_accounts
  FOR DELETE
  TO authenticated
  USING (auth.uid() = muted_by_user_id);

-- Create index for better performance
CREATE INDEX idx_muted_accounts_muted_by_user_id ON muted_accounts(muted_by_user_id);
CREATE INDEX idx_muted_accounts_muted_user_id ON muted_accounts(muted_user_id); 