const { getSupabase } = require('../supabaseClient');
const { setCors, bearerToken } = require('../util');

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  try {
    await getSupabase().rpc('app_logout', { p_token: bearerToken(req) });
  } catch (err) {
    console.error(err);
  }
  return res.status(200).json({ ok: true });
};
