const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { loginValidator } = require("../validators/authValidator");

router.get("/login", authController.getLogin);
router.post("/login", loginValidator, authController.postLogin);
router.post("/logout", authController.postLogout);

module.exports = router;