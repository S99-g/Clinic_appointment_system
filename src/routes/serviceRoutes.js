const express = require("express");
const router = express.Router();

const serviceController = require("../controllers/serviceController");
const { requireAuth } = require("../middlewares/requireAuth");
const { requireRole } = require("../middlewares/requireRole");
const { serviceValidator } = require("../validators/serviceValidator");
const { ROLES } = require("../config/roles");

router.get("/services", requireAuth, requireRole(ROLES.ADMIN), serviceController.list);
router.get("/services/new", requireAuth, requireRole(ROLES.ADMIN), serviceController.newForm);
router.post("/services", requireAuth, requireRole(ROLES.ADMIN), serviceValidator, serviceController.create);
router.get("/services/:id/edit", requireAuth, requireRole(ROLES.ADMIN), serviceController.editForm);
router.post("/services/:id", requireAuth, requireRole(ROLES.ADMIN), serviceValidator, serviceController.update);
router.post("/services/:id/toggle-status", requireAuth, requireRole(ROLES.ADMIN), serviceController.toggleStatus);

module.exports = router;
