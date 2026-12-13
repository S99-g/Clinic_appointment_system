const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointmentController");
const { requireAuth } = require("../middlewares/requireAuth");
const { requireRole } = require("../middlewares/requireRole");
const { appointmentValidator } = require("../validators/appointmentValidator");
const { ROLES } = require("../config/roles");

const canBook = [ROLES.ADMIN, ROLES.RECEPTIONIST];
const canView = [ROLES.ADMIN, ROLES.RECEPTIONIST, ROLES.DOCTOR];

router.get("/appointments", requireAuth, requireRole(...canView), appointmentController.list);
router.get("/appointments/new", requireAuth, requireRole(...canBook), appointmentController.newForm);
router.post("/appointments", requireAuth, requireRole(...canBook), appointmentValidator, appointmentController.create);
router.get("/appointments/:id", requireAuth, requireRole(...canView), appointmentController.detail);
router.post("/appointments/:id/status", requireAuth, requireRole(...canView), appointmentController.updateStatus);

module.exports = router;
