const { validationResult } = require("express-validator");
const serviceService = require("../services/serviceService");

async function list(req, res) {
  const services = await serviceService.getAllServices();
  res.render("services/serviceList", { services });
}

function newForm(req, res) {
  res.render("services/serviceForm", { mode: "create", service: null });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/services/new");
  }
  await serviceService.createService(req.body);
  req.flash("success", "Service created");
  res.redirect("/services");
}

async function editForm(req, res) {
  const service = await serviceService.getById(req.params.id);
  res.render("services/serviceForm", { mode: "edit", service });
}

async function update(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect(`/services/${req.params.id}/edit`);
  }
  await serviceService.editService(req.params.id, req.body);
  req.flash("success", "Service updated");
  res.redirect("/services");
}

async function toggleStatus(req, res) {
  await serviceService.toggleStatus(req.params.id);
  req.flash("success", "Service status updated");
  res.redirect("/services");
}

module.exports = { list, newForm, create, editForm, update, toggleStatus };
