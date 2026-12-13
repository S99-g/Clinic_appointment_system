const { validationResult } = require("express-validator");
const doctorService = require("../services/doctorService");

async function list(req, res) {
  const doctors = await doctorService.getAllDoctors();
  res.render("doctors/doctorList", { doctors });
}

async function newForm(req, res) {
  const departments = await doctorService.getDepartmentsForSelect();
  res.render("doctors/doctorForm", { mode: "create", doctor: null, departments });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/doctors/new");
  }
  await doctorService.createDoctor(req.body);
  req.flash("success", "Doctor created");
  res.redirect("/doctors");
}

async function editForm(req, res) {
  const [doctor, departments] = await Promise.all([
    doctorService.getDoctorById(req.params.id),
    doctorService.getDepartmentsForSelect(),
  ]);
  res.render("doctors/doctorForm", { mode: "edit", doctor, departments });
}

async function update(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect(`/doctors/${req.params.id}/edit`);
  }
  await doctorService.editDoctor(req.params.id, req.body);
  req.flash("success", "Doctor updated");
  res.redirect("/doctors");
}

async function toggleStatus(req, res) {
  await doctorService.toggleStatus(req.params.id);
  req.flash("success", "Doctor status updated");
  res.redirect("/doctors");
}

module.exports = { list, newForm, create, editForm, update, toggleStatus };
