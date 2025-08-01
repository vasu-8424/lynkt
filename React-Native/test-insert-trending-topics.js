const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const trendingTopics = [
  {
    header: "Make Labs session interesting",
    subHeader: "Lab safety Polls",
    description:
      "Lorem ipsum dolor sit amet consectetur. Sit feugiat et sed adipiscing condimentum. In amet feugiat phasellus viverra neque ligula fusce condime",
    buttonText: "Join Community",
  },
  {
    header: "Math Educator",
    subHeader: "New Geometry Lesson Plan",
    description:
      "Lorem ipsum dolor sit amet consectetur. Sit feugiat et sed adipiscing condimentum. In amet feugiat phasellus viverra neque ligula fusce condime",
    buttonText: "Join Group",
  },
  {
    header: "Event Alert",
    subHeader: "Regional education Conference",
    description:
      "Lorem ipsum dolor sit amet consectetur. Sit feugiat et sed adipiscing condimentum. In amet feugiat phasellus viverra neque ligula fusce condime",
    buttonText: "Register Now",
  },
  {
    header: "STEM Circle",
    subHeader: "Innovative Project Ideas",
    description:
      "Collaborate with STEM mentors and peers to explore hands-on ideas in labs and workshops. Drive creativity through teamwork.",
    buttonText: "Join Circle",
  },
];

async function insertTrendingTopics() {
  const { data, error } = await supabase
    .from('trending_topics')
    .insert(trendingTopics);

  if (error) {
    console.error('Error inserting trending topics:', error);
  } else {
    console.log('Inserted trending topics:', data);
  }
}

insertTrendingTopics(); 