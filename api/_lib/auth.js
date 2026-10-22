const { getSupabase } = require('./supabaseClient');
const { setCors } = require('./util');

// Verifies the caller's access token and loads their employee profile.
// Sends the error response itself and returns null when access is denied.
const OPEN_PROFILE = { id: 'open', email: '', full_name: 'Staff', role: 'admin', open: true };

function loginRequired() {
  return String(process.env.REQUIRE_LOGIN || 'true').toLowerCase() !== 'false';
}

async function authenticate(supabase, req, res, { adminOnly = false } = {}) {
  if (!loginRequired()) return { user: { id: 'open' }, profile: OPEN_PROFILE };
  const header = req.headers['authorization'] || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    res.status(401).json({ error: 'Not signed in' });
    return null;
  }
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data || !data.user) {
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
    return null;
  }
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).single();
  if (!profile) {
    res.status(403).json({ error: 'This account is not registered as an employee.' });
    return null;
  }
  if (adminOnly && profile.role !== 'admin') {
    res.status(403).json({ error: 'Admin access required.' });
    return null;
  }
  return { user: data.user, profile };
}

// Wraps an endpoint: CORS, OPTIONS, Supabase client, sign-in check, error safety net.
function withAuth(handler, opts = {}) {
  return async (req, res) => {
    setCors(res);
    if (req.method === 'OPTIONS') return res.status(204).end();
    let supabase;
    try {
      supabase = getSupabase();
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
    try {
      const auth = await authenticate(supabase, req, res, opts);
      if (!auth) return;
      return await handler(req, res, { supabase, auth });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Server error' });
    }
  };
}

function isAdmin(auth) {
  return auth.profile.role === 'admin';
}

module.exports = { withAuth, isAdmin };
