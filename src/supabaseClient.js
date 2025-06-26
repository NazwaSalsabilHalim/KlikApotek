// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ihfwvelropyvocowjmwb.supabase.co'; // Correct URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImloZnd2ZWxyb3B5dm9jb3dqbXdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk1Mzk3NTgsImV4cCI6MjA2NTExNTc1OH0.PJkUstZalalIiGlsURlMFAdu0PpjsKEDs3_ino6Dm0c'; // Correct API key

export const supabase = createClient(supabaseUrl, supabaseKey); // Named export
