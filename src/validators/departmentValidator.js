const { body } = require("express-validator");

const departmentValidator = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 3, max: 50 }).withMessage("Name must be 3 to 50 characters"),
  body("description")
    .optional({ checkFalsy: true })
    .isLength({ max: 200 }).withMessage("Description must be max 200 characters"),
];

module.exports = { departmentValidator };