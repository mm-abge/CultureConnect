const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'cultureconnect_super_secret_key';

/**
 * requireAuth — verifies the JWT in the Authorization header.
 * Attaches decoded user payload to req.user.
 */
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required. Please log in.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token. Please log in again.' });
  }
}

/**
 * requireRole(...roles) — must be used AFTER requireAuth.
 * Restricts the route to users whose role is in the provided list.
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role(s): ${roles.join(', ')}. Your role: ${req.user?.role || 'none'}.`,
      });
    }
    next();
  };
}

module.exports = { requireAuth, requireRole };
