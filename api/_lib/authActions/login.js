const { getSupabase } = require('../supabaseClient');
const { setCors, rpcFail } = require('../util');

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { username, password } = req.body || {};
    if (!username || !password) return res.status(400).json({ error: 'Username and password are required' });
    const { data, error } = await getSupabase().rpc('app_login', { p_username: username, p_password: password });
    if (error) return rpcFail(res, error);
    return res.status(200).json({ access_token: data.token, profile: data.profile });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};
