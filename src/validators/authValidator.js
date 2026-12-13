const { body } = require("express-validator");

const loginValidator = [
  body("identifier").trim().notEmpty().withMessage("Email/Mobile is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

const registerValidator = [
  body("full_name").trim().notEmpty().withMessage("Full name is required"),
  body("email").trim().isEmail().withMessage("A valid email is required"),
  body("mobile")
    .trim()
    .notEmpty().withMessage("Mobile number is required")
    .isMobilePhone().withMessage("Enter a valid mobile number"),
  body("password")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role")
    .isIn(["ADMIN", "DOCTOR", "RECEPTIONIST", "PATIENT"])
    .withMessage("Invalid role selected"),
];

module.exports = { loginValidator, registerValidator };