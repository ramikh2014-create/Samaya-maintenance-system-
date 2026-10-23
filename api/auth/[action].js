// One serverless function serving /api/auth/login, /api/auth/logout and /api/auth/settings
// (Vercel's free plan allows a maximum of 12 functions per project).
const handlers = {
  login: require('../_lib/authActions/login'),
  logout: require('../_lib/authActions/logout'),
  settings: require('../_lib/authActions/settings'),
};

module.exports = (req, res) => {
  const handler = handlers[req.query.action];
  if (!handler) return res.status(404).json({ error: 'Not found' });
  return handler(req, res);
};
