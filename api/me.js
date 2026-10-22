const { withAuth } = require('./_lib/auth');

module.exports = withAuth(async (req, res, { auth }) => {
  const { id, email, full_name, role, open } = auth.profile;
  res.status(200).json({ id, email, full_name, role, open: !!open });
});
