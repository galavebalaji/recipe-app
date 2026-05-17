/**
 * Validation Middleware
 * Validates incoming requests before processing
 */

const { validateRecipe, sanitizeRecipe } = require('../utils/validators');
const { formatError } = require('../utils/responseFormatter');
const constants = require('../config/constants');
const { AppError } = require('./errorHandler');

/**
 * Middleware to validate recipe data
 */
function validateRecipeData(req, res, next) {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      throw new AppError(
        constants.ERROR_MESSAGES.MISSING_REQUIRED_FIELDS,
        constants.STATUS_CODES.BAD_REQUEST
      );
    }

    // Sanitize input
    const sanitized = sanitizeRecipe(req.body);

    // Validate sanitized data
    const validation = validateRecipe(sanitized);

    if (!validation.isValid) {
      throw new AppError(
        constants.ERROR_MESSAGES.INVALID_RECIPE_DATA,
        constants.STATUS_CODES.BAD_REQUEST
      );
    }

    // Attach sanitized data to request
    req.validatedBody = sanitized;
    next();
  } catch (error) {
    next(error);
  }
}

/**
 * Middleware to validate recipe ID parameter
 */
function validateRecipeId(req, res, next) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id) || id <= 0) {
      throw new AppError(
        'Invalid recipe ID',
        constants.STATUS_CODES.BAD_REQUEST
      );
    }

    req.recipeId = id;
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  validateRecipeData,
  validateRecipeId,
};
