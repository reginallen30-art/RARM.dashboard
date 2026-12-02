// ============================================================
// supabase-config.js
// Enter your Supabase Project URL and Publishable (anon) Key below.
// NEVER put your secret or service-role key in browser code!
// ============================================================

const SUPABASE_URL = "https://ddhbekrcmpttjhhzpeyf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_8spd6PXvwkzEAPxNVRC2oA_DgTFFFdA";

function isSupabaseConfigured() {
  return (
    SUPABASE_URL &&
    SUPABASE_URL.startsWith("https://") &&
    SUPABASE_URL.includes(".supabase.co") &&
    SUPABASE_PUBLISHABLE_KEY &&
    SUPABASE_PUBLISHABLE_KEY !== "YOUR_SUPABASE_PUBLISHABLE_KEY"
  );
}

const supabaseClient =
  typeof supabase !== "undefined" && isSupabaseConfigured()
    ? supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;
