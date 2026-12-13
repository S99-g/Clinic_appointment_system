const { body } = require("express-validator");

const appointmentValidator = [
  body("patient_id").notEmpty().withMessage("Patient is required"),
  body("doctor_id").notEmpty().withMessage("Doctor is required"),
  body("appointment_date")
    .notEmpty().withMessage("Date is required")
    .isDate().withMessage("Must be a valid date (YYYY-MM-DD)"),
  body("appointment_time")
    .notEmpty().withMessage("Time is required")
    .matches(/^\d{2}:\d{2}$/)
    .withMessage("Time must be in HH:MM format"),
  body("notes")
    .optional({ checkFalsy: true })
    .isLength({ max: 500 })
    .withMessage("Notes must be max 500 characters"),
];

module.exports = { appointmentValidator };
