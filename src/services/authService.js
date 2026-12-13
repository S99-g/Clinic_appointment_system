const bcrypt = require("bcrypt");
const { findActiveUserByEmailOrMobile } = require("../repositories/userRepository");

async function login(identifier, password) {
  const user = await findActiveUserByEmailOrMobile(identifier);
  if (!user) return null;

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;

  return {
    id: user.id,
    fullName: user.full_name,
    role: user.role,
    email: user.email,
    mobile: user.mobile,
  };
}

module.exports = { login };