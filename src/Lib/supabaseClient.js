// lib/supabaseClient.js

import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-url-polyfill/auto'; // ✅ Fixes Hermes issues

const supabaseUrl = 'https://maudhnqqmiqpneaknwnl.supabase.co'; // replace this
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hdWRobnFxbWlxcG5lYWtud25sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAyMjg4MjAsImV4cCI6MjA2NTgwNDgyMH0.8dRlBQVfv0Uk_mFBsJUSiisztNTeQvZQDt-5R1HtMo0'; // replace this

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
