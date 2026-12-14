const { getSupabase } = require('./supabaseClient');
const { setCors, bearerToken } = require('./util');

// Asks the database who is calling. When "require sign-in" is off, everyone is treated as
// full-access "Staff". Sends the error response itself and returns null when access is denied.
async function authenticate(supabase, req, res, { adminOnly = false } = {}) {
  const token = bearerToken(req);
  const { data, error } = await supabase.rpc('app_authorize', { p_token: token });
  if (error) {
    res.status(500).json({ error: error.message });
    return null;
  }
  if (!data || !data.profile) {
    res.status(401).json({ error: 'Please sign in.' });
    return null;
  }
  if (adminOnly && data.profile.role !== 'admin') {
    res.status(403).json({ error: 'Full access is required.' });
    return null;
  }
  return { user: { id: data.profile.id }, profile: data.profile, token };
}

// Wraps an endpoint: CORS, OPTIONS, database client, sign-in check, error safety net.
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
      return await handler(req, res, { supabase, auth, token: auth.token });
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
