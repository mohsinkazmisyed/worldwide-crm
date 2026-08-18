import { createClient } from "@supabase/supabase-js";

// These values are safe to be public — the "publishable" key is designed for
// client-side use (protected by Row Level Security policies on the table).
const SUPABASE_URL = "https://mesoehucfydsnhmzrmsf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Tc2JedEGXm_IqsdM95cbGg_YFWkFUvR";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
