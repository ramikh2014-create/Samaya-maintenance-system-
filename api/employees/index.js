const { withAuth } = require('../_lib/auth');
const { rpcFail } = require('../_lib/util');

module.exports = withAuth(
  async (req, res, { supabase, token }) => {
    if (req.method === 'GET') {
      const { data, error } = await supabase.rpc('app_list_users', { p_token: token });
      if (error) return rpcFail(res, error);
      return res.status(200).json(data);
    }
    if (req.method === 'POST') {
      const b = req.body || {};
      const { data, error } = await supabase.rpc('app_create_user', {
        p_token: token,
        p_username: b.username,
        p_full_name: b.full_name,
        p_password: b.password,
        p_role: b.role || 'staff',
      });
      if (error) return rpcFail(res, error);
      return res.status(201).json(data);
    }
    res.setHeader('Allow', 'GET,POST,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  },
  { adminOnly: true }
);
