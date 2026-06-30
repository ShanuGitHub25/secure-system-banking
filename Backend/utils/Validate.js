const { validationResult } = require('express-validator');

/**
 * Middleware that checks the results of express-validator validation chains.
 * If validation errors exist, responds with 400 and a list of meaningful
 * error messages. Otherwise, passes control to the next handler.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }

  next();
};

module.exports = validate;