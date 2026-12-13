const { body } = require("express-validator");

const serviceValidator = [
  body("name")
    .trim()
    .notEmpty().withMessage("Service name is required")
    .isLength({ min: 2, max: 100 }).withMessage("Name must be 2–100 characters"),
  body("fee")
    .isFloat({ min: 0 })
    .withMessage("Fee must be a non-negative number"),
  body("description")
    .optional({ checkFalsy: true })
    .isLength({ max: 300 })
    .withMessage("Description must be max 300 characters"),
];

module.exports = { serviceValidator };
