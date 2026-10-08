// One serverless function serving /api/auth/login, /api/auth/refresh and /api/auth/setup
// (Vercel's free plan allows a maximum of 12 functions per project).
const handlers = {
  login: require('../_lib/authActions/login'),
  refresh: require('../_lib/authActions/refresh'),
  setup: require('../_lib/authActions/setup'),
};

module.exports = (req, res) => {
  const handler = handlers[req.query.action];
  if (!handler) return res.status(404).json({ error: 'Not found' });
  return handler(req, res);
};
