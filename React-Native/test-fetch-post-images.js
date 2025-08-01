const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function fetchPostImages() {
  const { data, error } = await supabase
    .from('posts')
    .select('id, media_urls');

  if (error) {
    console.error('Error fetching posts:', error);
    return;
  }

  data.forEach(post => {
    console.log(`Post ID: ${post.id}`);
    console.log('Media URLs:', post.media_urls);
    if (Array.isArray(post.media_urls)) {
      post.media_urls.forEach((url, idx) => {
        console.log(`  Image ${idx + 1}: ${url}`);
      });
    }
    console.log('---');
  });
}

fetchPostImages(); 