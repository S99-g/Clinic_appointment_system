const repo = require("../repositories/departmentRepository");

async function getAllDepartments() {
  return repo.listDepartments();
}

async function createDepartment(data) {
  const exists = await repo.existsDepartmentName(data.name);
  if (exists) {
    const err = new Error("Department name already exists");
    err.statusCode = 400;
    throw err;
  }
  return repo.createDepartment(data);
}

async function editDepartment(id, data) {
  const exists = await repo.existsDepartmentName(data.name, id);
  if (exists) {
    const err = new Error("Department name already exists");
    err.statusCode = 400;
    throw err;
  }
  return repo.updateDepartment(id, data);
}

async function toggleStatus(id) {
  const dep = await repo.toggleDepartmentStatus(id);
  if (!dep) {
    const err = new Error("Department not found");
    err.statusCode = 404;
    throw err;
  }
  return dep;
}

async function getById(id) {
  const dep = await repo.getDepartmentById(id);
  if (!dep) {
    const err = new Error("Department not found");
    err.statusCode = 404;
    throw err;
  }
  return dep;
}

module.exports = { getAllDepartments, createDepartment, editDepartment, toggleStatus, getById };