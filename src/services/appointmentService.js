const repo = require("../repositories/appointmentRepository");

async function getAll(filters) {
  return repo.listAppointments(filters);
}

async function getById(id) {
  const a = await repo.getAppointmentById(id);
  if (!a) {
    const err = new Error("Appointment not found");
    err.statusCode = 404;
    throw err;
  }
  return a;
}

async function book(data) {
  const conflict = await repo.checkSlotConflict(
    data.doctor_id,
    data.appointment_date,
    data.appointment_time
  );
  if (conflict) {
    const err = new Error("This time slot is already booked for the doctor");
    err.statusCode = 409;
    throw err;
  }
  return repo.createAppointment(data);
}

const VALID_STATUSES = ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"];

async function changeStatus(id, status) {
  if (!VALID_STATUSES.includes(status)) {
    const err = new Error("Invalid status");
    err.statusCode = 400;
    throw err;
  }
  const a = await repo.updateStatus(id, status);
  if (!a) {
    const err = new Error("Appointment not found");
    err.statusCode = 404;
    throw err;
  }
  return a;
}

module.exports = { getAll, getById, book, changeStatus };
