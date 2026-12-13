const { body } = require("express-validator");

const patientValidator = [
  body("full_name")
    .trim()
    .notEmpty().withMessage("Full name is required")
    .isLength({ min: 2, max: 100 }).withMessage("Name must be 2–100 characters"),
  body("mobile")
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Valid 10-digit Indian mobile number is required"),
  body("gender")
    .optional({ checkFalsy: true })
    .isIn(["Male", "Female", "Other"])
    .withMessage("Gender must be Male, Female, or Other"),
  body("dob")
    .optional({ checkFalsy: true })
    .isDate()
    .withMessage("Date of birth must be a valid date (YYYY-MM-DD)"),
  body("email")
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage("Must be a valid email address"),
  body("address")
    .optional({ checkFalsy: true })
    .isLength({ max: 300 })
    .withMessage("Address must be max 300 characters"),
];

module.exports = { patientValidator };
