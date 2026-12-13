const { pool } = require("../config/dbConfig");

async function listPatients() {
  const { rows } = await pool.query(`
    SELECT * FROM patients ORDER BY created_at DESC
  `);
  return rows;
}

async function getPatientById(id) {
  const { rows } = await pool.query(`SELECT * FROM patients WHERE id = $1`, [id]);
  return rows[0] || null;
}

async function searchPatients(query) {
  const like = `%${query}%`;
  const { rows } = await pool.query(`
    SELECT * FROM patients
    WHERE full_name ILIKE $1 OR mobile ILIKE $1
    ORDER BY full_name ASC
    LIMIT 20
  `, [like]);
  return rows;
}

async function createPatient({ full_name, dob, gender, mobile, email, address }) {
  const { rows } = await pool.query(`
    INSERT INTO patients (full_name, dob, gender, mobile, email, address)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `, [full_name, dob || null, gender || null, mobile, email || null, address || null]);
  return rows[0];
}

async function updatePatient(id, { full_name, dob, gender, mobile, email, address }) {
  const { rows } = await pool.query(`
    UPDATE patients
    SET full_name = $1, dob = $2, gender = $3,
        mobile = $4, email = $5, address = $6, updated_at = NOW()
    WHERE id = $7
    RETURNING *
  `, [full_name, dob || null, gender || null, mobile, email || null, address || null, id]);
  return rows[0] || null;
}

async function existsMobile(mobile, excludeId = null) {
  const params = [mobile];
  let sql = `SELECT 1 FROM patients WHERE mobile = $1`;
  if (excludeId) { sql += ` AND id <> $2`; params.push(excludeId); }
  sql += ` LIMIT 1`;
  const { rows } = await pool.query(sql, params);
  return rows.length > 0;
}

module.exports = { listPatients, getPatientById, searchPatients, createPatient, updatePatient, existsMobile };
