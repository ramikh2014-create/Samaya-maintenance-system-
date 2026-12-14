const { withAuth } = require('./_lib/auth');

module.exports = withAuth(async (req, res, { auth }) => {
  const { id, username, full_name, role, open } = auth.profile;
  res.status(200).json({ id, username, full_name, role, open: !!open });
});
