const { pool } = require("../config/dbConfig");

async function listServices() {
  const { rows } = await pool.query(`SELECT * FROM services ORDER BY name ASC`);
  return rows;
}

async function getServiceById(id) {
  const { rows } = await pool.query(`SELECT * FROM services WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function createService({ name, description, fee }) {
  const { rows } = await pool.query(`
    INSERT INTO services (name, description, fee)
    VALUES ($1, $2, $3) RETURNING *
  `, [name, description || null, fee]);
  return rows[0];
}

async function updateService(id, { name, description, fee }) {
  const { rows } = await pool.query(`
    UPDATE services SET name = $1, description = $2, fee = $3, updated_at = NOW()
    WHERE id = $4 RETURNING *
  `, [name, description || null, fee, id]);
  return rows[0] || null;
}

async function toggleServiceStatus(id) {
  const { rows } = await pool.query(`
    UPDATE services SET is_active = NOT is_active, updated_at = NOW()
    WHERE id = $1 RETURNING *
  `, [id]);
  return rows[0] || null;
}

async function existsServiceName(name, excludeId = null) {
  const params = [name.toLowerCase()];
  let sql = `SELECT 1 FROM services WHERE LOWER(name) = $1`;
  if (excludeId) { sql += ` AND id <> $2`; params.push(excludeId); }
  sql += ` LIMIT 1`;
  const { rows } = await pool.query(sql, params);
  return rows.length > 0;
}

module.exports = { listServices, getServiceById, createService, updateService, toggleServiceStatus, existsServiceName };
