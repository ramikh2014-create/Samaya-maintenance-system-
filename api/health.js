const { getSupabase } = require('./_lib/supabaseClient');

module.exports = async (req, res) => {
  const out = { ok: true, service: 'hotel-maintenance-api' };
  if (req.query && req.query.db) {
    try {
      const { error } = await getSupabase().from('rooms').select('number').limit(1);
      out.db = error ? 'error: ' + error.message : 'ok';
      if (error) out.ok = false;
    } catch (err) {
      out.ok = false;
      out.db = 'error: ' + err.message;
    }
  }
  res.status(out.ok ? 200 : 500).json(out);
};
