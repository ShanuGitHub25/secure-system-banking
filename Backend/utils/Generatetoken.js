  const jwt = require('jsonwebtoken');

  /**
   * Generates a signed JWT containing the user's id and role.
   * @param {string} id - User's MongoDB ObjectId
   * @param {string} role - User's role (user/admin)
   * @returns {string} signed JWT
   */
  const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });
  };

  module.exports = generateToken;