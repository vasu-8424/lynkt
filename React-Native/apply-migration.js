const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0MDQxMDQ0NiwiZXhwIjoyMDU1OTg2NDQ2fQ.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function applyMigration() {
  try {
    console.log('Applying muted_accounts table migration...');
    
    // Create the muted_accounts table
    const { error: createError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS muted_accounts (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          muted_by_user_id uuid REFERENCES auth.users NOT NULL,
          muted_user_id uuid REFERENCES auth.users NOT NULL,
          created_at timestamptz DEFAULT now(),
          UNIQUE(muted_by_user_id, muted_user_id)
        );
      `
    });

    if (createError) {
      console.error('Error creating table:', createError);
      return;
    }

    // Enable RLS
    const { error: rlsError } = await supabase.rpc('exec_sql', {
      sql: 'ALTER TABLE muted_accounts ENABLE ROW LEVEL SECURITY;'
    });

    if (rlsError) {
      console.error('Error enabling RLS:', rlsError);
      return;
    }

    // Create policies
    const policies = [
      `CREATE POLICY "Users can read their own muted accounts"
        ON muted_accounts
        FOR SELECT
        TO authenticated
        USING (auth.uid() = muted_by_user_id);`,
      
      `CREATE POLICY "Users can mute other users"
        ON muted_accounts
        FOR INSERT
        TO authenticated
        WITH CHECK (auth.uid() = muted_by_user_id);`,
      
      `CREATE POLICY "Users can unmute other users"
        ON muted_accounts
        FOR DELETE
        TO authenticated
        USING (auth.uid() = muted_by_user_id);`
    ];

    for (const policy of policies) {
      const { error: policyError } = await supabase.rpc('exec_sql', { sql: policy });
      if (policyError) {
        console.error('Error creating policy:', policyError);
      }
    }

    // Create indexes
    const indexes = [
      'CREATE INDEX IF NOT EXISTS idx_muted_accounts_muted_by_user_id ON muted_accounts(muted_by_user_id);',
      'CREATE INDEX IF NOT EXISTS idx_muted_accounts_muted_user_id ON muted_accounts(muted_user_id);'
    ];

    for (const index of indexes) {
      const { error: indexError } = await supabase.rpc('exec_sql', { sql: index });
      if (indexError) {
        console.error('Error creating index:', indexError);
      }
    }

    console.log('Migration applied successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
  }
}

applyMigration(); 