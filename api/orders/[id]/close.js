const { withAuth } = require('../../_lib/auth');

module.exports = withAuth(async (req, res, { supabase, auth }) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { data, error } = await supabase
    .from('orders')
    .update({
      status: 'done',
      completed_date: new Date().toISOString().slice(0, 10),
      updated_at: new Date().toISOString(),
      updated_by_name: auth.profile.full_name,
    })
    .eq('id', req.query.id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});
