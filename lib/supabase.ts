import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Public client — used for client-side and for reads protected by RLS.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Service-role client — bypasses RLS. Use ONLY in server-side code
// (API routes, server components, server actions), never in the browser.
export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  { auth: { persistSession: false, autoRefreshToken: false } }
);