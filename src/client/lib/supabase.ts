import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Browser client: uses the public anon key only. Row Level Security in
// Supabase is what protects your data — never ship the service role key here.
let client: SupabaseClient | null = null;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export function getSupabase(): SupabaseClient {
  if (!client) {
    if (!isSupabaseConfigured) {
      throw new Error(
        'Supabase is not configured: set SUPABASE_URL and SUPABASE_ANON_KEY in .env and rebuild the client.'
      );
    }
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return client;
}
