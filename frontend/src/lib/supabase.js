
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const missingSupabaseVariables = [
  !supabaseUrl && "VITE_SUPABASE_URL",
  !supabasePublishableKey && "VITE_SUPABASE_PUBLISHABLE_KEY",
].filter(Boolean);

export const supabase = missingSupabaseVariables.length
  ? null
  : createClient(supabaseUrl, supabasePublishableKey);
