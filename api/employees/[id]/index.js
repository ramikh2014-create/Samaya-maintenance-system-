const { withAuth } = require('../../_lib/auth');
const { rpcFail } = require('../../_lib/util');

module.exports = withAuth(
  async (req, res, { supabase, token }) => {
    const { id } = req.query;

    if (req.method === 'PATCH') {
      const b = req.body || {};
      const { error } = await supabase.rpc('app_update_user', {
        p_token: token,
        p_id: id,
        p_full_name: b.full_name ?? null,
        p_role: b.role ?? null,
        p_password: b.password || null,
      });
      if (error) return rpcFail(res, error);
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const { error } = await supabase.rpc('app_delete_user', { p_token: token, p_id: id });
      if (error) return rpcFail(res, error);
      return res.status(204).end();
    }

    res.setHeader('Allow', 'PATCH,DELETE,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  },
  { adminOnly: true }
);
