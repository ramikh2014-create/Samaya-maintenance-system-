const { withAuth } = require('../_lib/auth');
const { rpcFail } = require('../_lib/util');

// Store & Inventory Control.
// Every call goes through a database function that checks who is signed in
// (same model as the rest of the app), so it works with the public key too.
//   GET   ?res=items          stock balance per item
//   POST  ?res=items          add an item            (admin)
//   PATCH ?res=items&id=...   edit an item           (admin)
//   GET   ?res=movements[&item=&room=&order=&limit=]
//   POST  ?res=move           receive / issue / return / adjust
//   POST  ?res=install        confirm that issued material was installed
// Movements can never be edited or deleted; each one records who did it and when.
module.exports = withAuth(async (req, res, { supabase, token }) => {
  const q = req.query || {};
  const body = req.body || {};
  const what = q.res || 'items';
  const done = (status, { data, error }) => (error ? rpcFail(res, error) : res.status(status).json(data));
  const num = (v) => (v === undefined || v === null || v === '' ? null : Number(v));

  if (what === 'items') {
    if (req.method === 'GET') {
      return done(200, await supabase.rpc('inventory_list', { p_token: token }));
    }
    const fields = {
      p_name: body.name,
      p_name_ar: body.name_ar || null,
      p_category: body.category || null,
      p_unit: body.unit || 'pcs',
      p_min: num(body.min_stock) || 0,
      p_location: body.location || null,
    };
    if (req.method === 'POST') {
      return done(201, await supabase.rpc('inventory_item_create', { p_token: token, p_code: body.code, ...fields }));
    }
    if (req.method === 'PATCH' && q.id) {
      return done(200, await supabase.rpc('inventory_item_update', {
        p_token: token, p_id: q.id, ...fields, p_active: body.active === undefined ? true : !!body.active,
      }));
    }
  }

  if (what === 'movements' && req.method === 'GET') {
    return done(200, await supabase.rpc('inventory_movements', {
      p_token: token,
      p_item: q.item || null,
      p_room: q.room ? parseInt(q.room, 10) : null,
      p_order: q.order || null,
      p_limit: parseInt(q.limit, 10) || 200,
    }));
  }

  if (what === 'move' && req.method === 'POST') {
    return done(201, await supabase.rpc('inventory_move', {
      p_token: token,
      p_item: body.item,
      p_kind: body.kind,
      p_qty: Number(body.qty),
      p_order: body.order || null,
      p_room: body.room ? parseInt(body.room, 10) : null,
      p_recipient: body.recipient || null,
      p_reference: body.reference || null,
      p_note: body.note || null,
    }));
  }

  if (what === 'install' && req.method === 'POST') {
    return done(200, await supabase.rpc('inventory_mark_installed', { p_token: token, p_movement: body.id }));
  }

  res.setHeader('Allow', 'GET,POST,PATCH,OPTIONS');
  return res.status(405).json({ error: 'Method not allowed' });
});
