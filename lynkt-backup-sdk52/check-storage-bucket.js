const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function checkStorageBucket() {
  try {
    console.log('Checking post-images storage bucket...');
    
    // List buckets to see if post-images exists
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('Error listing buckets:', bucketsError);
      return;
    }
    
    const postImagesBucket = buckets.find(bucket => bucket.name === 'post-images');
    
    if (!postImagesBucket) {
      console.log('❌ post-images bucket does not exist!');
      console.log('\n📋 MANUAL FIX REQUIRED:');
      console.log('1. Go to your Supabase Dashboard');
      console.log('2. Go to Storage section');
      console.log('3. Create a new bucket named "post-images"');
      console.log('4. Set it to PUBLIC (not private)');
      console.log('5. Add this RLS policy for public access:');
      console.log(`
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'post-images');
      `);
    } else {
      console.log('✅ post-images bucket exists!');
      
      // Check if bucket is public
      if (postImagesBucket.public) {
        console.log('✅ Bucket is public - images will be accessible via URL');
      } else {
        console.log('⚠️  Bucket is private - images may not be accessible');
        console.log('Make sure to set the bucket to PUBLIC in Supabase Dashboard');
      }
    }
    
  } catch (error) {
    console.error('Script error:', error);
  }
}

checkStorageBucket(); 