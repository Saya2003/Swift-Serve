// backend/test-supabase.js

require('dotenv').config();
const supabase = require('./supabaseClient');

async function testConnection() {
    console.log('Testing Supabase connection...');
    console.log('URL:', process.env.SUPABASE_URL);
    console.log('Key:', process.env.SUPABASE_KEY ? 'Found (hidden)' : 'Missing');
    
    try {
        // Try to query tickets table
        const { data, error } = await supabase
            .from('tickets')
            .select('*')
            .limit(1);

        if (error) {
            console.error('❌ Connection failed:', error);
        } else {
            console.log('✅ Connection successful!');
            console.log('Sample data:', data);
        }
    } catch (err) {
        console.error('❌ Error:', err);
    }
}

testConnection();