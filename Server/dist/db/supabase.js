import { createClient } from "@supabase/supabase-js";
import { getConfig } from "../config.js";
export function isSupabaseConfigured() {
    const { supabaseUrl, supabaseServiceKey } = getConfig();
    return Boolean(supabaseUrl && supabaseServiceKey);
}
export function getSupabaseAdmin() {
    const { supabaseUrl, supabaseServiceKey } = getConfig();
    if (!supabaseUrl || !supabaseServiceKey)
        return null;
    return createClient(supabaseUrl, supabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
    });
}
