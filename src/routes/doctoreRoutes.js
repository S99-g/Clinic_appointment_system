const express = require("express");
const router = express.Router();

const doctorController = require("../controllers/doctoreController");
const { requireAuth } = require("../middlewares/requireAuth");
const { requireRole } = require("../middlewares/requireRole");
const { doctorValidator } = require("../validators/doctorValidator");
const { ROLES } = require("../config/roles");

router.get("/doctors", requireAuth, requireRole(ROLES.ADMIN), doctorController.list);
router.get("/doctors/new", requireAuth, requireRole(ROLES.ADMIN), doctorController.newForm);
router.post("/doctors", requireAuth, requireRole(ROLES.ADMIN), doctorValidator, doctorController.create);
router.get("/doctors/:id/edit", requireAuth, requireRole(ROLES.ADMIN), doctorController.editForm);
router.post("/doctors/:id", requireAuth, requireRole(ROLES.ADMIN), doctorValidator, doctorController.update);
router.post("/doctors/:id/toggle-status", requireAuth, requireRole(ROLES.ADMIN), doctorController.toggleStatus);

module.exports = router;
