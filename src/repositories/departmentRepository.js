const { pool } = require("../config/dbConfig");

async function listDepartments() {
  const { rows } = await pool.query(
    `SELECT * FROM departments ORDER BY created_at DESC`
  );
  return rows;
}

async function getDepartmentById(id) {
  const { rows } = await pool.query(`SELECT * FROM departments WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function existsDepartmentName(name, excludeId = null) {
  const params = [name.toLowerCase()];
  let sql = `SELECT 1 FROM departments WHERE LOWER(name) = $1`;
  if (excludeId) {
    sql += ` AND id <> $2`;
    params.push(excludeId);
  }
  sql += ` LIMIT 1`;
  const { rows } = await pool.query(sql, params);
  return rows.length > 0;
}

async function createDepartment({ name, description }) {
  const { rows } = await pool.query(
    `INSERT INTO departments (name, description)
     VALUES ($1, $2)
     RETURNING *`,
    [name, description || null]
  );
  return rows[0];
}

async function updateDepartment(id, { name, description }) {
  const { rows } = await pool.query(
    `UPDATE departments
     SET name = $1, description = $2, updated_at = NOW()
     WHERE id = $3
     RETURNING *`,
    [name, description || null, id]
  );
  return rows[0];
}

async function toggleDepartmentStatus(id) {
  const { rows } = await pool.query(
    `UPDATE departments
     SET is_active = NOT is_active, updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [id]
  );
  return rows[0] || null;
}

module.exports = {
  listDepartments,
  getDepartmentById,
  existsDepartmentName,
  createDepartment,
  updateDepartment,
  toggleDepartmentStatus,
};