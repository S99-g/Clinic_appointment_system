const { validationResult } = require("express-validator");
const departmentService = require("../services/departmentService");

async function list(req, res) {
  const departments = await departmentService.getAllDepartments();
  res.render("departments/list", { departments });
}

function newForm(req, res) {
  res.render("departments/form", { mode: "create", department: null });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/departments/new");
  }

  await departmentService.createDepartment(req.body);
  req.flash("success", "Department created");
  res.redirect("/departments");
}

async function editForm(req, res) {
  const department = await departmentService.getById(req.params.id);
  res.render("departments/form", { mode: "edit", department });
}

async function update(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect(`/departments/${req.params.id}/edit`);
  }

  await departmentService.editDepartment(req.params.id, req.body);
  req.flash("success", "Department updated");
  res.redirect("/departments");
}

async function toggleStatus(req, res) {
  await departmentService.toggleStatus(req.params.id);
  req.flash("success", "Status updated");
  res.redirect("/departments");
}

module.exports = { list, newForm, create, editForm, update, toggleStatus };