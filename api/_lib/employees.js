const ROLES = ['admin', 'staff'];

// Creates the sign-in account and the matching employee profile.
async function createEmployee(supabase, body) {
  const email = String(body.email || '').trim().toLowerCase();
  const fullName = String(body.full_name || '').trim();
  const password = String(body.password || '');
  const role = body.role || 'staff';

  if (!fullName) return { error: 'Full name is required' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'A valid email is required' };
  if (password.length < 8) return { error: 'Password must be at least 8 characters' };
  if (!ROLES.includes(role)) return { error: `role must be one of ${ROLES.join(', ')}` };

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error) {
    const dup = /already|registered|exists/i.test(error.message);
    return { error: dup ? 'An account with this email already exists' : error.message, status: dup ? 409 : 400 };
  }

  const { data: profile, error: pErr } = await supabase
    .from('profiles')
    .insert({ id: data.user.id, email, full_name: fullName, role })
    .select()
    .single();
  if (pErr) {
    await supabase.auth.admin.deleteUser(data.user.id); // roll back the half-created account
    return { error: pErr.message, status: 500 };
  }
  return { profile };
}

module.exports = { createEmployee, ROLES };
