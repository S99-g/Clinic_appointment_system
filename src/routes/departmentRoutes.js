const express = require("express");
const router = express.Router();

const departmentController = require("../controllers/departmentController");
const { requireAuth } = require("../middlewares/requireAuth");
const { requireRole } = require("../middlewares/requireRole");
const { departmentValidator } = require("../validators/departmentValidator");
const { ROLES } = require("../config/roles");

router.get("/departments", requireAuth, requireRole(ROLES.ADMIN), departmentController.list);
router.get("/departments/new", requireAuth, requireRole(ROLES.ADMIN), departmentController.newForm);
router.post("/departments", requireAuth, requireRole(ROLES.ADMIN), departmentValidator, departmentController.create);
router.get("/departments/:id/edit", requireAuth, requireRole(ROLES.ADMIN), departmentController.editForm);
router.post("/departments/:id", requireAuth, requireRole(ROLES.ADMIN), departmentValidator, departmentController.update);
router.post("/departments/:id/toggle-status", requireAuth, requireRole(ROLES.ADMIN), departmentController.toggleStatus);

module.exports = router;