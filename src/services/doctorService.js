const bcrypt = require("bcrypt");
const repo = require("../repositories/doctorRepository");
const { listDepartments } = require("../repositories/departmentRepository");

async function getAllDoctors() {
  return repo.listDoctors();
}

async function getDoctorById(id) {
  const doc = await repo.getDoctorById(id);
  if (!doc) {
    const err = new Error("Doctor not found");
    err.statusCode = 404;
    throw err;
  }
  return doc;
}

async function createDoctor(data) {
  const exists = await repo.existsEmailOrMobile(data.email, data.mobile);
  if (exists) {
    const err = new Error("Email or mobile already in use");
    err.statusCode = 400;
    throw err;
  }
  const password_hash = await bcrypt.hash(data.password, 10);
  return repo.createDoctor({ ...data, password_hash });
}

async function editDoctor(id, data) {
  const doc = await getDoctorById(id);
  const exists = await repo.existsEmailOrMobile(data.email, data.mobile, doc.user_id);
  if (exists) {
    const err = new Error("Email or mobile already in use");
    err.statusCode = 400;
    throw err;
  }
  return repo.updateDoctor(id, data);
}

async function toggleStatus(id) {
  const result = await repo.toggleDoctorStatus(id);
  if (!result) {
    const err = new Error("Doctor not found");
    err.statusCode = 404;
    throw err;
  }
  return result;
}

async function getDepartmentsForSelect() {
  return listDepartments();
}

module.exports = { getAllDoctors, getDoctorById, createDoctor, editDoctor, toggleStatus, getDepartmentsForSelect };
