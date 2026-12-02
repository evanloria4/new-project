import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Server-only admin client. The service role key bypasses Row Level Security,
// so this module must never be imported from client code.
// Created lazily so the server can boot without Supabase env vars.
let client: SupabaseClient | null = null;

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceRoleKey) {
      throw new Error(
        'Supabase admin client is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'
      );
    }
    client = createClient(url, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return client;
}
