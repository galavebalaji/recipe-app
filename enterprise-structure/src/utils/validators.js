/**
 * Validation Schemas
 * Input validation rules for recipes
 */

const constants = require('../config/constants');

/**
 * Validate recipe data
 * @param {Object} recipe - Recipe object to validate
 * @returns {Object} - { isValid: boolean, errors: Array }
 */
function validateRecipe(recipe) {
  const errors = [];

  // Title validation
  if (!recipe.title || typeof recipe.title !== 'string') {
    errors.push('Title is required and must be a string');
  } else if (
    recipe.title.length < constants.VALIDATION.RECIPE_TITLE_MIN_LENGTH ||
    recipe.title.length > constants.VALIDATION.RECIPE_TITLE_MAX_LENGTH
  ) {
    errors.push(
      `Title must be between ${constants.VALIDATION.RECIPE_TITLE_MIN_LENGTH} and ${constants.VALIDATION.RECIPE_TITLE_MAX_LENGTH} characters`
    );
  }

  // Description validation (optional)
  if (recipe.description && recipe.description.length > constants.VALIDATION.RECIPE_DESCRIPTION_MAX_LENGTH) {
    errors.push(`Description must not exceed ${constants.VALIDATION.RECIPE_DESCRIPTION_MAX_LENGTH} characters`);
  }

  // Cook time validation
  if (
    !Number.isInteger(recipe.cookTime) ||
    recipe.cookTime < constants.VALIDATION.COOK_TIME_MIN ||
    recipe.cookTime > constants.VALIDATION.COOK_TIME_MAX
  ) {
    errors.push(
      `Cook time must be between ${constants.VALIDATION.COOK_TIME_MIN} and ${constants.VALIDATION.COOK_TIME_MAX} minutes`
    );
  }

  // Servings validation
  if (
    !Number.isInteger(recipe.servings) ||
    recipe.servings < constants.VALIDATION.SERVINGS_MIN ||
    recipe.servings > constants.VALIDATION.SERVINGS_MAX
  ) {
    errors.push(
      `Servings must be between ${constants.VALIDATION.SERVINGS_MIN} and ${constants.VALIDATION.SERVINGS_MAX}`
    );
  }

  // Difficulty validation
  if (
    recipe.difficulty &&
    !constants.VALIDATION.DIFFICULTY_LEVELS.includes(recipe.difficulty)
  ) {
    errors.push(
      `Difficulty must be one of: ${constants.VALIDATION.DIFFICULTY_LEVELS.join(', ')}`
    );
  }

  // Ingredients validation
  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length === 0) {
    errors.push('Ingredients must be a non-empty array');
  }

  // Instructions validation
  if (!Array.isArray(recipe.instructions) || recipe.instructions.length === 0) {
    errors.push('Instructions must be a non-empty array');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Sanitize recipe data
 * Remove or trim unwanted fields
 * @param {Object} recipe - Recipe object to sanitize
 * @returns {Object} - Sanitized recipe
 */
function sanitizeRecipe(recipe) {
  return {
    title: (recipe.title || '').trim(),
    description: (recipe.description || '').trim(),
    cookTime: parseInt(recipe.cookTime) || 0,
    servings: parseInt(recipe.servings) || 1,
    difficulty: recipe.difficulty || 'Easy',
    ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients.map(i => String(i).trim()) : [],
    instructions: Array.isArray(recipe.instructions) ? recipe.instructions.map(i => String(i).trim()) : [],
    tags: Array.isArray(recipe.tags) ? recipe.tags.map(t => String(t).trim()).filter(t => t) : [],
  };
}

module.exports = {
  validateRecipe,
  sanitizeRecipe,
};
