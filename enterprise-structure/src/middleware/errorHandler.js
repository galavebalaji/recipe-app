/**
 * Error Handler Middleware
 * Centralized error handling for all errors
 */

const logger = require('../config/logger');
const { formatError } = require('../utils/responseFormatter');
const constants = require('../config/constants');

/**
 * Global error handling middleware
 * Should be the last middleware in the chain
 */
function errorHandler(err, req, res, next) {
  // Log the error
  logger.error(`Error: ${err.message}`, err);

  // Determine status code and message
  let statusCode = err.statusCode || constants.STATUS_CODES.INTERNAL_SERVER_ERROR;
  let message = err.message || constants.ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
  let errors = err.errors || null;

  // Handle validation errors
  if (err.name === 'ValidationError') {
    statusCode = constants.STATUS_CODES.BAD_REQUEST;
    message = constants.ERROR_MESSAGES.INVALID_INPUT;
    errors = err.details || [err.message];
  }

  // Handle not found errors
  if (err.statusCode === constants.STATUS_CODES.NOT_FOUND) {
    message = err.message || constants.ERROR_MESSAGES.RECIPE_NOT_FOUND;
  }

  // Send error response
  const errorResponse = formatError(message, statusCode, errors);
  res.status(statusCode).json(errorResponse);
}

/**
 * Custom error class
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

module.exports = {
  errorHandler,
  AppError,
};
