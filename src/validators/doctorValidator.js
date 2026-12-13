const { body } = require("express-validator");

const doctorValidator = [
  body("full_name").trim().notEmpty().withMessage("Full name is required"),
  body("email").trim().isEmail().withMessage("Valid email is required"),
  body("mobile")
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Valid 10-digit Indian mobile number is required"),
  body("department_id").notEmpty().withMessage("Department is required"),
  body("specialization").trim().notEmpty().withMessage("Specialization is required"),
  body("consultation_fee")
    .isFloat({ min: 0 })
    .withMessage("Consultation fee must be a positive number"),
  body("password")
    .optional({ checkFalsy: true })
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

module.exports = { doctorValidator };
