const { withAuth } = require('../_lib/auth');

module.exports = withAuth(async (req, res, { supabase }) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { data, error } = await supabase.from('rooms').select('*').order('number', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});
