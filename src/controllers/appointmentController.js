const { validationResult } = require("express-validator");
const appointmentService = require("../services/appointmentService");
const { listDoctors } = require("../repositories/doctorRepository");
const { listPatients } = require("../repositories/patientRepository");

async function list(req, res) {
  const filters = {};
  if (req.query.date) filters.date = req.query.date;
  if (req.query.status) filters.status = req.query.status;

  // Doctors only see their own appointments
  if (req.session.user.role === "DOCTOR") {
    // assumes doctor's doctor-row id is stored in session when we later enhance auth
    filters.doctorId = req.query.doctorId || undefined;
  }

  const appointments = await appointmentService.getAll(filters);
  res.render("appointments/appointmentList", { appointments, filters });
}

async function newForm(req, res) {
  const [doctors, patients] = await Promise.all([listDoctors(), listPatients()]);
  res.render("appointments/appointmentForm", { doctors, patients, appointment: null });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/appointments/new");
  }
  await appointmentService.book(req.body);
  req.flash("success", "Appointment booked");
  res.redirect("/appointments");
}

async function detail(req, res) {
  const appointment = await appointmentService.getById(req.params.id);
  res.render("appointments/appointmentDetail", { appointment });
}

async function updateStatus(req, res) {
  await appointmentService.changeStatus(req.params.id, req.body.status);
  req.flash("success", "Status updated");
  res.redirect("/appointments");
}

module.exports = { list, newForm, create, detail, updateStatus };
