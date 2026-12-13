const { pool } = require("../config/dbConfig");

async function listDoctors() {
  const { rows } = await pool.query(`
    SELECT d.*, u.full_name, u.email, u.mobile, u.is_active,
           dep.name AS department_name
    FROM doctors d
    JOIN users u ON u.id = d.user_id
    JOIN departments dep ON dep.id = d.department_id
    ORDER BY u.full_name ASC
  `);
  return rows;
}

async function getDoctorById(id) {
  const { rows } = await pool.query(`
    SELECT d.*, u.full_name, u.email, u.mobile, u.is_active,
           dep.name AS department_name
    FROM doctors d
    JOIN users u ON u.id = d.user_id
    JOIN departments dep ON dep.id = d.department_id
    WHERE d.id = $1
  `, [id]);
  return rows[0] || null;
}

async function createDoctor({ full_name, email, mobile, password_hash, department_id, specialization, consultation_fee }) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows: userRows } = await client.query(
      `INSERT INTO users (full_name, email, mobile, password_hash, role)
       VALUES ($1, $2, $3, $4, 'DOCTOR') RETURNING id`,
      [full_name, email, mobile, password_hash]
    );
    const userId = userRows[0].id;
    const { rows: docRows } = await client.query(
      `INSERT INTO doctors (user_id, department_id, specialization, consultation_fee)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, department_id, specialization, consultation_fee]
    );
    await client.query("COMMIT");
    return docRows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function updateDoctor(id, { department_id, specialization, consultation_fee }) {
  const { rows } = await pool.query(
    `UPDATE doctors
     SET department_id = $1, specialization = $2, consultation_fee = $3, updated_at = NOW()
     WHERE id = $4 RETURNING *`,
    [department_id, specialization, consultation_fee, id]
  );
  return rows[0] || null;
}

async function toggleDoctorStatus(doctorId) {
  const { rows } = await pool.query(
    `UPDATE users SET is_active = NOT is_active
     WHERE id = (SELECT user_id FROM doctors WHERE id = $1)
     RETURNING is_active`,
    [doctorId]
  );
  return rows[0] || null;
}

async function existsEmailOrMobile(email, mobile, excludeUserId = null) {
  const params = [email, mobile];
  let sql = `SELECT 1 FROM users WHERE (email = $1 OR mobile = $2)`;
  if (excludeUserId) {
    sql += ` AND id <> $3`;
    params.push(excludeUserId);
  }
  sql += ` LIMIT 1`;
  const { rows } = await pool.query(sql, params);
  return rows.length > 0;
}

module.exports = {
  listDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  toggleDoctorStatus,
  existsEmailOrMobile,
};
