/**
 * Middleware factory to restrict route access based on user role(s).
 * Must be used AFTER the `protect` middleware, since it relies on req.user.
 *
 * Usage: router.get('/admin-only', protect, authorize('admin'), handler)
 *
 * @param {...string} roles - Allowed roles for the route
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. Please log in.',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Role '${req.user.role}' is not authorized for this resource.`,
      });
    }

    next();
  };
};

module.exports = { authorize };