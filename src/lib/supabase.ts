import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isConfigured =
    supabaseUrl &&
    supabaseUrl !== 'your_supabase_url' &&
    supabaseAnonKey &&
    supabaseAnonKey !== 'your_supabase_anon_key';

if (!isConfigured) {
    console.warn('Supabase not configured. Using Mock Mode.');
}

// Create client even if not configured to prevent crashes, but it won't work for real queries
export const supabase = createClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder-key'
);
