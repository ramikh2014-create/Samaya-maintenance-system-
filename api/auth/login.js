const { getSupabase, getFreshClient } = require('../_lib/supabaseClient');
const { setCors } = require('../_lib/util');

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST,OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const { data, error } = await getFreshClient().auth.signInWithPassword({
      email: String(email).trim().toLowerCase(),
      password: String(password),
    });
    if (error || !data.session) return res.status(401).json({ error: 'Invalid email or password' });

    const { data: profile } = await getSupabase()
      .from('profiles')
      .select('id,email,full_name,role')
      .eq('id', data.user.id)
      .single();
    if (!profile) return res.status(403).json({ error: 'This account is not registered as an employee.' });

    return res.status(200).json({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      expires_at: data.session.expires_at,
      profile,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};
