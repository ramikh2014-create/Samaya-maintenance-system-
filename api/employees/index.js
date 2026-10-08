const { withAuth } = require('../_lib/auth');
const { createEmployee } = require('../_lib/employees');

module.exports = withAuth(
  async (req, res, { supabase }) => {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('profiles')
        .select('id,email,full_name,role,created_at')
        .order('created_at', { ascending: true });
      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json(data);
    }
    if (req.method === 'POST') {
      const result = await createEmployee(supabase, req.body || {});
      if (result.error) return res.status(result.status || 400).json({ error: result.error });
      return res.status(201).json(result.profile);
    }
    res.setHeader('Allow', 'GET,POST,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  },
  { adminOnly: true }
);
