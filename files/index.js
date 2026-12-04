const { withAuth, isAdmin } = require('../_lib/auth');
const { rpcFail } = require('../_lib/util');

// Store & Inventory Control.
//   GET    ?res=items                 stock balance per item (on hand, issued, issued-but-not-installed)
//   POST   ?res=items                 add an item            (admin)
//   PATCH  ?res=items&id=...          edit an item           (admin)
//   GET    ?res=movements[&item=&room=&order=&limit=]   movement log
//   POST   ?res=move                  receive / issue / return / adjust (database function checks every rule)
//   POST   ?res=install               confirm that issued material was installed
// Movements can never be edited or deleted; every one records who did it and when.
module.exports = withAuth(async (req, res, { supabase, auth, token }) => {
  const q = req.query || {};
  const body = req.body || {};
  const what = q.res || 'items';

  if (what === 'items') {
    if (req.method === 'GET') {
      const { data, error } = await supabase.from('inventory_balance').select('*').order('name');
      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json(data);
    }
    if (!isAdmin(auth)) return res.status(403).json({ error: 'Full access is required.' });
    const fields = {};
    if (body.name !== undefined) fields.name = String(body.name).trim();
    if (body.name_ar !== undefined) fields.name_ar = String(body.name_ar).trim() || null;
    if (body.category !== undefined) fields.category = String(body.category).trim() || null;
    if (body.unit !== undefined) fields.unit = String(body.unit).trim() || 'pcs';
    if (body.min_stock !== undefined) fields.min_stock = Math.max(0, Number(body.min_stock) || 0);
    if (body.location !== undefined) fields.location = String(body.location).trim() || null;
    if (body.active !== undefined) fields.active = !!body.active;
    if (req.method === 'POST') {
      fields.code = String(body.code || '').trim().toUpperCase();
      if (!fields.code || !fields.name) return res.status(400).json({ error: 'Item code and name are required' });
      fields.created_by_name = auth.profile.full_name;
      const { data, error } = await supabase.from('inventory_items').insert(fields).select().single();
      if (error) {
        const dup = error.code === '23505';
        return res.status(dup ? 400 : 500).json({ error: dup ? 'Item code already exists' : error.message });
      }
      return res.status(201).json(data);
    }
    if (req.method === 'PATCH' && q.id) {
      if (fields.name === '') return res.status(400).json({ error: 'Item name is required' });
      const { data, error } = await supabase.from('inventory_items').update(fields).eq('id', q.id).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json(data);
    }
  }

  if (what === 'movements' && req.method === 'GET') {
    let query = supabase.from('stock_movements').select('*').order('created_at', { ascending: false })
      .limit(Math.min(parseInt(q.limit, 10) || 200, 1000));
    if (q.item) query = query.eq('item_id', q.item);
    if (q.room) query = query.eq('room', parseInt(q.room, 10));
    if (q.order) query = query.eq('order_id', q.order);
    const { data, error } = await query;
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (what === 'move' && req.method === 'POST') {
    const { data, error } = await supabase.rpc('inventory_move', {
      p_token: token,
      p_item: body.item,
      p_kind: body.kind,
      p_qty: Number(body.qty),
      p_order: body.order || null,
      p_room: body.room ? parseInt(body.room, 10) : null,
      p_recipient: body.recipient || null,
      p_reference: body.reference || null,
      p_note: body.note || null,
    });
    if (error) return rpcFail(res, error);
    return res.status(201).json(data);
  }

  if (what === 'install' && req.method === 'POST') {
    const { data, error } = await supabase.rpc('inventory_mark_installed', { p_token: token, p_movement: body.id });
    if (error) return rpcFail(res, error);
    return res.status(200).json(data);
  }

  res.setHeader('Allow', 'GET,POST,PATCH,OPTIONS');
  return res.status(405).json({ error: 'Method not allowed' });
});
