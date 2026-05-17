/**
 * Response Formatter
 * Standardized response format for all API responses
 */

const constants = require('../config/constants');

/**
 * Format successful response
 * @param {*} data - Response data
 * @param {String} message - Success message
 * @param {Number} statusCode - HTTP status code
 * @returns {Object} - Formatted response
 */
function formatSuccess(data, message = 'Success', statusCode = constants.STATUS_CODES.OK) {
  return {
    success: true,
    statusCode,
    message,
    data,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Format error response
 * @param {String} message - Error message
 * @param {Number} statusCode - HTTP status code
 * @param {Array} errors - Validation errors array
 * @returns {Object} - Formatted error response
 */
function formatError(message = 'An error occurred', statusCode = constants.STATUS_CODES.INTERNAL_SERVER_ERROR, errors = null) {
  const response = {
    success: false,
    statusCode,
    message,
    timestamp: new Date().toISOString(),
  };

  if (errors && errors.length > 0) {
    response.errors = errors;
  }

  return response;
}

module.exports = {
  formatSuccess,
  formatError,
};
