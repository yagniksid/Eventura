import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { getConfig } from "../config.js";

export function isSupabaseConfigured(): boolean {
  const { supabaseUrl, supabaseServiceKey } = getConfig();
  return Boolean(supabaseUrl && supabaseServiceKey);
}

export function getSupabaseAdmin(): SupabaseClient | null {
  const { supabaseUrl, supabaseServiceKey } = getConfig();
  if (!supabaseUrl || !supabaseServiceKey) return null;

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
