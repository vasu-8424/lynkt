const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testPosts() {
  try {
    console.log('Testing posts functionality...');
    
    // First, check if posts table exists
    const { data: tableCheck, error: tableError } = await supabase
      .from('posts')
      .select('count')
      .limit(1);
    
    if (tableError) {
      console.error('Posts table might not exist:', tableError.message);
      
      // Try to create the posts table
      console.log('Attempting to create posts table...');
      const { error: createError } = await supabase.rpc('exec_sql', {
        sql: `
          CREATE TABLE IF NOT EXISTS posts (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            user_id uuid REFERENCES auth.users NOT NULL,
            user_name text NOT NULL,
            user_role text DEFAULT 'Member',
            user_avatar text,
            title text,
            content text NOT NULL,
            hashtags text[],
            media_urls text[],
            visibility text DEFAULT 'public',
            shared_groups text[],
            shared_community text,
            likes integer DEFAULT 0,
            comments integer DEFAULT 0,
            shares integer DEFAULT 0,
            saves integer DEFAULT 0,
            created_at timestamptz DEFAULT now(),
            updated_at timestamptz DEFAULT now()
          );
        `
      });
      
      if (createError) {
        console.error('Error creating posts table:', createError);
        return;
      }
      
      console.log('Posts table created successfully!');
    } else {
      console.log('Posts table exists!');
    }
    
    // Check how many posts exist
    const { count, error: countError } = await supabase
      .from('posts')
      .select('*', { count: 'exact', head: true });
    
    if (countError) {
      console.error('Error counting posts:', countError);
      return;
    }
    
    console.log(`Found ${count} posts in the database`);
    
    // If no posts exist, add some sample posts
    if (count === 0) {
      console.log('Adding sample posts...');
      
      const samplePosts = [
        {
          user_id: '00000000-0000-0000-0000-000000000001', // dummy user ID
          user_name: 'Saras Jamie',
          user_role: 'Math Teacher',
          user_avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
          title: 'New Math Lesson Plan',
          content: 'Just created an exciting new lesson plan for teaching quadratic equations. The students really enjoyed the interactive approach!',
          hashtags: ['#mathematics', '#teaching', '#lessonplan'],
          media_urls: ['https://images.unsplash.com/photo-1588776814546-3f82d6e1f2d5'],
          visibility: 'public',
          likes: 15,
          comments: 3,
          shares: 2,
          saves: 1
        },
        {
          user_id: '00000000-0000-0000-0000-000000000002', // dummy user ID
          user_name: 'Ravi Mehta',
          user_role: 'Physics Expert',
          user_avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
          title: 'Quantum Mechanics Workshop',
          content: 'Excited to share the results from our quantum mechanics workshop. The students were fascinated by the wave-particle duality!',
          hashtags: ['#physics', '#quantum', '#workshop'],
          media_urls: ['https://images.unsplash.com/photo-1581093588401-b8d888d1f5e8'],
          visibility: 'public',
          likes: 23,
          comments: 7,
          shares: 5,
          saves: 3
        }
      ];
      
      const { error: insertError } = await supabase
        .from('posts')
        .insert(samplePosts);
      
      if (insertError) {
        console.error('Error inserting sample posts:', insertError);
        return;
      }
      
      console.log('Sample posts added successfully!');
    }
    
    // Now fetch and display posts
    const { data: posts, error: fetchError } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (fetchError) {
      console.error('Error fetching posts:', fetchError);
      return;
    }
    
    console.log('Successfully fetched posts:');
    posts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.user_name} - ${post.title}`);
    });
    
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testPosts(); 