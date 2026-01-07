const jwt = require('jsonwebtoken');
const config = require('../config/config');
const User = require('../models/User');

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Access denied. No token provided.',
      statusCode: 401
    });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);

    // Find user from decoded token
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token. User not found.',
        statusCode: 401
      });
    }

    req.user = {
      id: user._id.toString(),
      email: user.email,
      name: user.name
    };
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      error: 'Invalid or expired token.',
      statusCode: 403
    });
  }
};

// Optional auth - doesn't fail if no token, but attaches user if present
const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    req.user = user ? { id: user._id.toString(), email: user.email, name: user.name } : null;
  } catch (error) {
    req.user = null;
  }
  next();
};

module.exports = { authenticateToken, optionalAuth };
