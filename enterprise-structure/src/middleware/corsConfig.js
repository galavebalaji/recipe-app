/**
 * CORS Configuration Middleware
 * Handles Cross-Origin Resource Sharing
 */

const environment = require('../config/environment');

/**
 * Middleware to enable CORS
 */
function corsConfig(req, res, next) {
  const origin = req.headers.origin || environment.CORS_ORIGIN;

  res.header('Access-Control-Allow-Origin', origin);
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

  if (environment.CORS_CREDENTIALS) {
    res.header('Access-Control-Allow-Credentials', 'true');
  }

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
}

module.exports = {
  corsConfig,
};
