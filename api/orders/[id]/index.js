const { withAuth, isAdmin } = require('../../_lib/auth');
const { pickOrderFields } = require('../../_lib/util');

module.exports = withAuth(async (req, res, { supabase, auth }) => {
  const { id } = req.query;

  if (req.method === 'GET') {
    const { data, error } = await supabase.from('orders').select('*').eq('id', id).single();
    if (error) return res.status(404).json({ error: 'Order not found' });
    return res.status(200).json(data);
  }

  if (req.method === 'PATCH') {
    let fields;
    try {
      fields = pickOrderFields(req.body || {});
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
    if (fields.status === 'done' && !fields.completed_date) {
      fields.completed_date = new Date().toISOString().slice(0, 10);
    }
    fields.updated_at = new Date().toISOString();
    fields.updated_by_name = auth.profile.full_name;
    const { data, error } = await supabase.from('orders').update(fields).eq('id', id).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (req.method === 'POST') {
    const action = req.query.action;
    if (action !== 'close' && action !== 'reopen') {
      return res.status(400).json({ error: "action must be 'close' or 'reopen'" });
    }
    const given = (req.body || {}).completed_date;
    const today = /^\d{4}-\d{2}-\d{2}$/.test(given || '') ? given : new Date().toISOString().slice(0, 10);
    const patch = action === 'close' ? { status: 'done', completed_date: today } : { status: 'pending', completed_date: null };
    patch.updated_at = new Date().toISOString();
    patch.updated_by_name = auth.profile.full_name;
    const { data, error } = await supabase.from('orders').update(patch).eq('id', id).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (req.method === 'DELETE') {
    if (!isAdmin(auth)) return res.status(403).json({ error: 'Only admins can delete work orders.' });
    const { error } = await supabase.from('orders').delete().eq('id', id);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(204).end();
  }

  res.setHeader('Allow', 'GET,PATCH,POST,DELETE,OPTIONS');
  return res.status(405).json({ error: 'Method not allowed' });
});
