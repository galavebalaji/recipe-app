/**
 * Recipe Routes
 * Defines all recipe-related endpoints
 */

const express = require('express');
const router = express.Router();
const recipeController = require('../../controllers/recipeController');
const { validateRecipeData, validateRecipeId } = require('../../middleware/validation');

/**
 * GET /api/v1/recipes
 * Get all recipes
 */
router.get('/', recipeController.getAllRecipes);

/**
 * GET /api/v1/recipes/search
 * Search recipes by query
 * Query params: q (search query)
 */
router.get('/search', recipeController.searchRecipes);

/**
 * GET /api/v1/recipes/:id
 * Get specific recipe by ID
 * Params: id (recipe ID)
 */
router.get('/:id', validateRecipeId, recipeController.getRecipeById);

/**
 * POST /api/v1/recipes
 * Create new recipe
 * Body: recipe data
 */
router.post('/', validateRecipeData, recipeController.createRecipe);

/**
 * PUT /api/v1/recipes/:id
 * Update recipe
 * Params: id (recipe ID)
 * Body: updated recipe data
 */
router.put('/:id', validateRecipeId, validateRecipeData, recipeController.updateRecipe);

/**
 * DELETE /api/v1/recipes/:id
 * Delete recipe
 * Params: id (recipe ID)
 */
router.delete('/:id', validateRecipeId, recipeController.deleteRecipe);

module.exports = router;
