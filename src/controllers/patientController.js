const { validationResult } = require("express-validator");
const patientService = require("../services/patientService");

async function list(req, res) {
  const query = req.query.q || "";
  const patients = query
    ? await patientService.searchPatients(query)
    : await patientService.getAllPatients();
  res.render("patients/patientList", { patients, query });
}

function newForm(req, res) {
  res.render("patients/patientForm", { mode: "create", patient: null });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/patients/new");
  }
  await patientService.createPatient(req.body);
  req.flash("success", "Patient registered");
  res.redirect("/patients");
}

async function editForm(req, res) {
  const patient = await patientService.getById(req.params.id);
  res.render("patients/patientForm", { mode: "edit", patient });
}

async function update(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect(`/patients/${req.params.id}/edit`);
  }
  await patientService.editPatient(req.params.id, req.body);
  req.flash("success", "Patient updated");
  res.redirect("/patients");
}

module.exports = { list, newForm, create, editForm, update };
