const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function createMutedTable() {
  try {
    console.log('Checking if muted_accounts table exists...');
    
    // Try to select from the table to see if it exists
    const { data, error } = await supabase
      .from('muted_accounts')
      .select('count')
      .limit(1);
    
    if (error && error.message.includes('relation "muted_accounts" does not exist')) {
      console.log('Table does not exist. Creating it...');
      
      // Create the table using SQL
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
      
      console.log('Table created successfully!');
    } else if (error) {
      console.error('Error checking table:', error);
      return;
    } else {
      console.log('Table already exists!');
    }
    
    console.log('Muted accounts table is ready!');
    
  } catch (error) {
    console.error('Script failed:', error);
  }
}

createMutedTable(); 