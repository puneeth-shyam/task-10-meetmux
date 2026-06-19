const { body, validationResult } = require('express-validator');

const validateRecord = [
  body('name').notEmpty().withMessage('Name is required'),
  body('status').notEmpty().withMessage('Status is required').isIn(['Active', 'Completed', 'Pending']).withMessage('Invalid status'),
  body('category_id').notEmpty().withMessage('Category is required').isInt(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateRecord };
