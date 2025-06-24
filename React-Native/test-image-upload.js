const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://dxhsmurbnfhkohqmmwuo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4aHNtdXJibmZoa29ocW1td3VvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA0MTA0NDYsImV4cCI6MjA1NTk4NjQ0Nn0.v_HnkWlnj64OVnzQMuxxPweM02soVZUr1qZNBSQrjuw';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testImageUpload() {
  try {
    console.log('Testing image upload to post-images bucket...');
    
    // Create a simple test image (1x1 pixel PNG)
    const testImageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
    
    // Convert base64 to Uint8Array
    const binaryString = atob(testImageBase64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    const testPath = `test/test-image-${Date.now()}.png`;
    
    console.log('Attempting to upload test image...');
    
    // Try to upload
    const { data, error } = await supabase.storage
      .from('post-images')
      .upload(testPath, bytes, {
        contentType: 'image/png',
        upsert: false
      });
    
    if (error) {
      console.error('❌ Upload failed:', error);
      console.log('\nPossible issues:');
      console.log('1. Bucket might not exist');
      console.log('2. Bucket might be private');
      console.log('3. RLS policies might be blocking upload');
      console.log('4. Anon key might not have upload permissions');
      return;
    }
    
    console.log('✅ Upload successful!');
    console.log('Upload data:', data);
    
    // Try to get public URL
    const { data: urlData } = supabase.storage
      .from('post-images')
      .getPublicUrl(testPath);
    
    console.log('✅ Public URL generated:', urlData.publicUrl);
    console.log('\n🎉 Test successful! Images should now work in your app.');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testImageUpload(); 