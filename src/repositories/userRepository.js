const { pool } = require("../config/dbConfig");

async function findActiveUserByEmailOrMobile(identifier) {
  const isEmail = identifier.includes("@");
  const query = isEmail
    ? `SELECT * FROM users WHERE email = $1 AND is_active = true LIMIT 1`
    : `SELECT * FROM users WHERE mobile = $1 AND is_active = true LIMIT 1`;

  const { rows } = await pool.query(query, [identifier]);
  return rows[0] || null;
}

module.exports = { findActiveUserByEmailOrMobile };