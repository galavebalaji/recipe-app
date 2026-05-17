/**
 * Constants
 * Centralized constants used throughout the application
 */

module.exports = {
  // HTTP Status Codes
  STATUS_CODES: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
    CONFLICT: 409,
  },

  // Error Messages
  ERROR_MESSAGES: {
    RECIPE_NOT_FOUND: 'Recipe not found',
    INVALID_RECIPE_DATA: 'Invalid recipe data provided',
    RECIPE_ALREADY_EXISTS: 'Recipe with this title already exists',
    INTERNAL_SERVER_ERROR: 'An internal server error occurred',
    INVALID_INPUT: 'Invalid input parameters',
    MISSING_REQUIRED_FIELDS: 'Missing required fields',
  },

  // Success Messages
  SUCCESS_MESSAGES: {
    RECIPE_CREATED: 'Recipe created successfully',
    RECIPE_UPDATED: 'Recipe updated successfully',
    RECIPE_DELETED: 'Recipe deleted successfully',
  },

  // Validation Rules
  VALIDATION: {
    RECIPE_TITLE_MIN_LENGTH: 3,
    RECIPE_TITLE_MAX_LENGTH: 100,
    RECIPE_DESCRIPTION_MAX_LENGTH: 500,
    COOK_TIME_MIN: 1,
    COOK_TIME_MAX: 1440, // 24 hours in minutes
    SERVINGS_MIN: 1,
    SERVINGS_MAX: 100,
    DIFFICULTY_LEVELS: ['Easy', 'Medium', 'Hard'],
  },

  // API Configuration
  API: {
    VERSION: 'v1',
    RATE_LIMIT_WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    RATE_LIMIT_MAX_REQUESTS: 100,
  },

  // Data File Paths
  DATA_PATHS: {
    RECIPES_FILE: 'data/recipes.json',
  },

  // Log Levels
  LOG_LEVELS: {
    ERROR: 'error',
    WARN: 'warn',
    INFO: 'info',
    DEBUG: 'debug',
  },
};
