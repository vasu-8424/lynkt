const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function checkMutedTable() {
  try {
    console.log('Checking muted_accounts table...');
    
    const { data, error } = await supabase
      .from('muted_accounts')
      .select('*')
      .limit(1);
    
    if (error) {
      console.log('❌ Table does not exist or error:', error.message);
      console.log('\n📋 MANUAL FIX REQUIRED:');
      console.log('1. Go to your Supabase Dashboard');
      console.log('2. Go to SQL Editor');
      console.log('3. Run this SQL:');
      console.log(`
CREATE TABLE IF NOT EXISTS muted_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  muted_by_user_id uuid REFERENCES auth.users NOT NULL,
  muted_user_id uuid REFERENCES auth.users NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(muted_by_user_id, muted_user_id)
);

-- Enable RLS
ALTER TABLE muted_accounts ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can read their own muted accounts"
  ON muted_accounts FOR SELECT TO authenticated
  USING (auth.uid() = muted_by_user_id);

CREATE POLICY "Users can mute other users"
  ON muted_accounts FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = muted_by_user_id);

CREATE POLICY "Users can unmute other users"
  ON muted_accounts FOR DELETE TO authenticated
  USING (auth.uid() = muted_by_user_id);
      `);
    } else {
      console.log('✅ Table exists! Mute functionality should work.');
    }
    
  } catch (error) {
    console.error('Script error:', error);
  }
}

checkMutedTable(); 