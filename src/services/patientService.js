const repo = require("../repositories/patientRepository");

async function getAllPatients() {
  return repo.listPatients();
}

async function searchPatients(query) {
  return repo.searchPatients(query);
}

async function getById(id) {
  const p = await repo.getPatientById(id);
  if (!p) {
    const err = new Error("Patient not found");
    err.statusCode = 404;
    throw err;
  }
  return p;
}

async function createPatient(data) {
  const exists = await repo.existsMobile(data.mobile);
  if (exists) {
    const err = new Error("Mobile number already registered");
    err.statusCode = 400;
    throw err;
  }
  return repo.createPatient(data);
}

async function editPatient(id, data) {
  const exists = await repo.existsMobile(data.mobile, id);
  if (exists) {
    const err = new Error("Mobile number already registered");
    err.statusCode = 400;
    throw err;
  }
  return repo.updatePatient(id, data);
}

module.exports = { getAllPatients, searchPatients, getById, createPatient, editPatient };
