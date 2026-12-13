const express = require("express");
const router = express.Router();

const patientController = require("../controllers/patientController");
const { requireAuth } = require("../middlewares/requireAuth");
const { requireRole } = require("../middlewares/requireRole");
const { patientValidator } = require("../validators/patientValidator");
const { ROLES } = require("../config/roles");

router.get("/patients", requireAuth, requireRole(ROLES.ADMIN, ROLES.RECEPTIONIST), patientController.list);
router.get("/patients/new", requireAuth, requireRole(ROLES.ADMIN, ROLES.RECEPTIONIST), patientController.newForm);
router.post("/patients", requireAuth, requireRole(ROLES.ADMIN, ROLES.RECEPTIONIST), patientValidator, patientController.create);
router.get("/patients/:id/edit", requireAuth, requireRole(ROLES.ADMIN, ROLES.RECEPTIONIST), patientController.editForm);
router.post("/patients/:id", requireAuth, requireRole(ROLES.ADMIN, ROLES.RECEPTIONIST), patientValidator, patientController.update);

module.exports = router;
