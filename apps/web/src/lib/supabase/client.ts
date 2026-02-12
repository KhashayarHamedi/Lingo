import { createBrowserClient } from "@supabase/ssr";

const SUPABASE_CONFIG_MSG =
  "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local. Get them from: https://supabase.com/dashboard/project/_/settings/api";

export const SUPABASE_CONFIG_LINK = "https://supabase.com/dashboard/project/_/settings/api";

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(url && key);
}

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(SUPABASE_CONFIG_MSG);
  }
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
