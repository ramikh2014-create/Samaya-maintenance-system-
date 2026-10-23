const { getSupabase } = require('../supabaseClient');
const { setCors, rpcFail, bearerToken } = require('../util');

// GET  -> { require_login }          POST { require_login: true|false } -> changes it.
// The database checks that the caller has full access (or that sign-in is currently off).
module.exports = async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    const supabase = getSupabase();
    const token = bearerToken(req);
    if (req.method === 'GET') {
      const { data, error } = await supabase.rpc('app_get_settings', { p_token: token });
      if (error) return rpcFail(res, error);
      return res.status(200).json(data);
    }
    if (req.method === 'POST') {
      const { data, error } = await supabase.rpc('app_set_require_login', {
        p_token: token,
        p_value: !!(req.body || {}).require_login,
      });
      if (error) return rpcFail(res, error);
      return res.status(200).json(data);
    }
    res.setHeader('Allow', 'GET,POST,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};
