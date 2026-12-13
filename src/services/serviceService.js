const repo = require("../repositories/serviceRepository");

async function getAllServices() {
  return repo.listServices();
}

async function getById(id) {
  const s = await repo.getServiceById(id);
  if (!s) {
    const err = new Error("Service not found");
    err.statusCode = 404;
    throw err;
  }
  return s;
}

async function createService(data) {
  const exists = await repo.existsServiceName(data.name);
  if (exists) {
    const err = new Error("Service name already exists");
    err.statusCode = 400;
    throw err;
  }
  return repo.createService(data);
}

async function editService(id, data) {
  const exists = await repo.existsServiceName(data.name, id);
  if (exists) {
    const err = new Error("Service name already exists");
    err.statusCode = 400;
    throw err;
  }
  return repo.updateService(id, data);
}

async function toggleStatus(id) {
  const s = await repo.toggleServiceStatus(id);
  if (!s) {
    const err = new Error("Service not found");
    err.statusCode = 404;
    throw err;
  }
  return s;
}

module.exports = { getAllServices, getById, createService, editService, toggleStatus };
