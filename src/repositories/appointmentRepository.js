const { pool } = require("../config/dbConfig");

async function listAppointments(filters = {}) {
  let sql = `
    SELECT a.*, p.full_name AS patient_name, p.mobile AS patient_mobile,
           u.full_name AS doctor_name, d.specialization,
           dep.name AS department_name
    FROM appointments a
    JOIN patients p ON p.id = a.patient_id
    JOIN doctors d ON d.id = a.doctor_id
    JOIN users u ON u.id = d.user_id
    JOIN departments dep ON dep.id = d.department_id
    WHERE 1=1
  `;
  const params = [];

  if (filters.doctorId) {
    params.push(filters.doctorId);
    sql += ` AND a.doctor_id = $${params.length}`;
  }
  if (filters.date) {
    params.push(filters.date);
    sql += ` AND a.appointment_date = $${params.length}`;
  }
  if (filters.status) {
    params.push(filters.status);
    sql += ` AND a.status = $${params.length}`;
  }

  sql += ` ORDER BY a.appointment_date DESC, a.appointment_time ASC`;
  const { rows } = await pool.query(sql, params);
  return rows;
}

async function getAppointmentById(id) {
  const { rows } = await pool.query(`
    SELECT a.*, p.full_name AS patient_name, p.mobile AS patient_mobile,
           u.full_name AS doctor_name, d.specialization,
           dep.name AS department_name
    FROM appointments a
    JOIN patients p ON p.id = a.patient_id
    JOIN doctors d ON d.id = a.doctor_id
    JOIN users u ON u.id = d.user_id
    JOIN departments dep ON dep.id = d.department_id
    WHERE a.id = $1
  `, [id]);
  return rows[0] || null;
}

async function createAppointment({ patient_id, doctor_id, appointment_date, appointment_time, notes }) {
  const { rows } = await pool.query(`
    INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, notes, status)
    VALUES ($1, $2, $3, $4, $5, 'SCHEDULED')
    RETURNING *
  `, [patient_id, doctor_id, appointment_date, appointment_time, notes || null]);
  return rows[0];
}

async function updateStatus(id, status) {
  const { rows } = await pool.query(`
    UPDATE appointments SET status = $1, updated_at = NOW()
    WHERE id = $2 RETURNING *
  `, [status, id]);
  return rows[0] || null;
}

async function checkSlotConflict(doctor_id, appointment_date, appointment_time, excludeId = null) {
  const params = [doctor_id, appointment_date, appointment_time];
  let sql = `
    SELECT 1 FROM appointments
    WHERE doctor_id = $1 AND appointment_date = $2
      AND appointment_time = $3 AND status <> 'CANCELLED'
  `;
  if (excludeId) { sql += ` AND id <> $4`; params.push(excludeId); }
  sql += ` LIMIT 1`;
  const { rows } = await pool.query(sql, params);
  return rows.length > 0;
}

module.exports = { listAppointments, getAppointmentById, createAppointment, updateStatus, checkSlotConflict };
