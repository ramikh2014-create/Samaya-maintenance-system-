const { withAuth } = require('../_lib/auth');

const ALLOWED_TYPES = ['Studio', '1BR'];

module.exports = withAuth(
  async (req, res, { supabase }) => {
    if (req.method !== 'PATCH') {
      res.setHeader('Allow', 'PATCH,OPTIONS');
      return res.status(405).json({ error: 'Method not allowed' });
    }
    const type = (req.body || {}).type;
    if (!ALLOWED_TYPES.includes(type)) {
      return res.status(400).json({ error: `type must be one of ${ALLOWED_TYPES.join(', ')}` });
    }
    const { data, error } = await supabase
      .from('rooms')
      .update({ type, updated_at: new Date().toISOString() })
      .eq('number', parseInt(req.query.number, 10))
      .select()
      .single();
    if (error) return res.status(500).json({ error: error.message });
    res.status(200).json(data);
  },
  { adminOnly: true }
);
