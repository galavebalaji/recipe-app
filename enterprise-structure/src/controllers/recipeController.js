/**
 * Recipe Controller
 * Handles HTTP requests and calls appropriate service methods
 * Acts as intermediary between routes and services
 */

const recipeService = require('../services/recipeService');
const { formatSuccess, formatError } = require('../utils/responseFormatter');
const constants = require('../config/constants');
const logger = require('../config/logger');

/**
 * Get all recipes
 * @route GET /api/v1/recipes
 */
async function getAllRecipes(req, res, next) {
  try {
    const recipes = recipeService.getAllRecipes();
    const response = formatSuccess(
      recipes,
      'Recipes retrieved successfully'
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
}

/**
 * Get recipe by ID
 * @route GET /api/v1/recipes/:id
 */
async function getRecipeById(req, res, next) {
  try {
    const recipe = recipeService.getRecipeById(req.recipeId);
    const response = formatSuccess(
      recipe,
      'Recipe retrieved successfully'
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
}

/**
 * Create new recipe
 * @route POST /api/v1/recipes
 */
async function createRecipe(req, res, next) {
  try {
    const recipe = recipeService.createRecipe(req.validatedBody);
    const response = formatSuccess(
      recipe,
      constants.SUCCESS_MESSAGES.RECIPE_CREATED,
      constants.STATUS_CODES.CREATED
    );
    res.status(constants.STATUS_CODES.CREATED).json(response);
  } catch (error) {
    next(error);
  }
}

/**
 * Update recipe
 * @route PUT /api/v1/recipes/:id
 */
async function updateRecipe(req, res, next) {
  try {
    const recipe = recipeService.updateRecipe(req.recipeId, req.validatedBody);
    const response = formatSuccess(
      recipe,
      constants.SUCCESS_MESSAGES.RECIPE_UPDATED
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete recipe
 * @route DELETE /api/v1/recipes/:id
 */
async function deleteRecipe(req, res, next) {
  try {
    const recipe = recipeService.deleteRecipe(req.recipeId);
    const response = formatSuccess(
      recipe,
      constants.SUCCESS_MESSAGES.RECIPE_DELETED
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
}

/**
 * Search recipes
 * @route GET /api/v1/recipes/search
 */
async function searchRecipes(req, res, next) {
  try {
    const query = req.query.q || '';

    if (!query || query.trim().length === 0) {
      throw new Error('Search query is required');
    }

    const recipes = recipeService.searchRecipes(query);
    const response = formatSuccess(
      recipes,
      `Found ${recipes.length} recipe(s)`
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  searchRecipes,
};
