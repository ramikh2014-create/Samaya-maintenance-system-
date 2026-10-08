const crypto = require('crypto');
const { getSupabase } = require('../_lib/supabaseClient');
const { setCors } = require('../_lib/util');
const { createEmployee } = require('../_lib/employees');

function sameCode(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// First-run only: creates the first administrator. Refuses once any employee exists.
module.exports = async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    const supabase = getSupabase();
    const { count, error } = await supabase.from('profiles').select('id', { count: 'exact', head: true });
    if (error) return res.status(500).json({ error: error.message });
    const needsSetup = count === 0;

    if (req.method === 'GET') return res.status(200).json({ needsSetup });

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET,POST,OPTIONS');
      return res.status(405).json({ error: 'Method not allowed' });
    }
    if (!needsSetup) return res.status(403).json({ error: 'Setup has already been completed.' });

    const expected = process.env.SETUP_CODE;
    if (!expected) return res.status(500).json({ error: 'SETUP_CODE is not configured on the server.' });
    if (!sameCode((req.body || {}).code || '', expected)) {
      return res.status(403).json({ error: 'Incorrect setup code.' });
    }

    const result = await createEmployee(supabase, { ...(req.body || {}), role: 'admin' });
    if (result.error) return res.status(result.status || 400).json({ error: result.error });
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};
