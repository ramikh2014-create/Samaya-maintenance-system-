const { createClient } = require('@supabase/supabase-js');

let cached = null;

function readEnv() {
  const url = process.env.SUPABASE_URL;
  // Service-role key (full access, needed for employee accounts) or the public anon key
  // (enough when the app runs without login and the tables allow anonymous access).
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      'Missing SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY). Set them in Vercel: Project -> Settings -> Environment Variables.'
    );
  }
  return { url, key };
}

const opts = { auth: { persistSession: false, autoRefreshToken: false } };

// Shared client for database work (service role, bypasses RLS).
function getSupabase() {
  if (cached) return cached;
  const { url, key } = readEnv();
  cached = createClient(url, key, opts);
  return cached;
}

// Throwaway client for sign-in / refresh calls, so a user's session
// can never leak into the shared database client.
function getFreshClient() {
  const { url, key } = readEnv();
  return createClient(url, key, opts);
}

module.exports = { getSupabase, getFreshClient };
