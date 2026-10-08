const { withAuth } = require('../../_lib/auth');
const { ROLES } = require('../../_lib/employees');

module.exports = withAuth(
  async (req, res, { supabase, auth }) => {
    const { id } = req.query;

    if (req.method === 'PATCH') {
      const b = req.body || {};
      const patch = {};
      if (b.full_name !== undefined) {
        const name = String(b.full_name).trim();
        if (!name) return res.status(400).json({ error: 'Full name cannot be empty' });
        patch.full_name = name;
      }
      if (b.role !== undefined) {
        if (!ROLES.includes(b.role)) return res.status(400).json({ error: `role must be one of ${ROLES.join(', ')}` });
        if (id === auth.user.id && b.role !== 'admin') {
          return res.status(400).json({ error: 'You cannot remove your own admin role' });
        }
        patch.role = b.role;
      }
      if (b.password) {
        if (String(b.password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
        const { error } = await supabase.auth.admin.updateUserById(id, { password: String(b.password) });
        if (error) return res.status(400).json({ error: error.message });
      }
      if (Object.keys(patch).length) {
        const { error } = await supabase.from('profiles').update(patch).eq('id', id);
        if (error) return res.status(500).json({ error: error.message });
      }
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      if (id === auth.user.id) return res.status(400).json({ error: 'You cannot delete your own account' });
      const { error } = await supabase.auth.admin.deleteUser(id);
      if (error) return res.status(500).json({ error: error.message });
      return res.status(204).end();
    }

    res.setHeader('Allow', 'PATCH,DELETE,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  },
  { adminOnly: true }
);
