/**
 * Request Logger Middleware
 * Logs all incoming requests and outgoing responses
 */

const logger = require('../config/logger');

/**
 * Middleware to log HTTP requests
 */
function requestLogger(req, res, next) {
  const startTime = Date.now();

  // Capture original send function
  const originalSend = res.send;

  // Override send to log response
  res.send = function (data) {
    const duration = Date.now() - startTime;
    logger.logRequest(req.method, req.path, res.statusCode, duration);

    // Call original send
    return originalSend.call(this, data);
  };

  next();
}

module.exports = {
  requestLogger,
};
