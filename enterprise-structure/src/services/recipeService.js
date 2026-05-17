/**
 * Recipe Service
 * Handles all data access and business logic for recipes
 * Acts as abstraction layer between controller and data storage
 */

const fs = require('fs');
const path = require('path');
const logger = require('../config/logger');
const { AppError } = require('../middleware/errorHandler');
const constants = require('../config/constants');

/**
 * RecipeService Class
 * Manages recipe data operations
 */
class RecipeService {
  constructor() {
    this.recipesFile = path.join(__dirname, '../../' + constants.DATA_PATHS.RECIPES_FILE);
  }

  /**
   * Read all recipes from file
   * @returns {Array} - Array of recipes
   */
  getAllRecipes() {
    try {
      const data = fs.readFileSync(this.recipesFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      logger.error(`Failed to read recipes file: ${error.message}`);
      return [];
    }
  }

  /**
   * Get recipe by ID
   * @param {Number} id - Recipe ID
   * @returns {Object} - Recipe object
   * @throws {AppError} - If recipe not found
   */
  getRecipeById(id) {
    const recipes = this.getAllRecipes();
    const recipe = recipes.find(r => r.id === id);

    if (!recipe) {
      throw new AppError(
        constants.ERROR_MESSAGES.RECIPE_NOT_FOUND,
        constants.STATUS_CODES.NOT_FOUND
      );
    }

    return recipe;
  }

  /**
   * Create new recipe
   * @param {Object} recipeData - Recipe data
   * @returns {Object} - Created recipe with ID
   */
  createRecipe(recipeData) {
    const recipes = this.getAllRecipes();

    // Check if recipe with same title exists
    if (recipes.some(r => r.title.toLowerCase() === recipeData.title.toLowerCase())) {
      throw new AppError(
        constants.ERROR_MESSAGES.RECIPE_ALREADY_EXISTS,
        constants.STATUS_CODES.CONFLICT
      );
    }

    // Generate ID
    const id = recipes.length > 0 ? Math.max(...recipes.map(r => r.id)) + 1 : 1;

    const newRecipe = {
      id,
      ...recipeData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    recipes.push(newRecipe);
    this._saveRecipes(recipes);

    logger.info(`Recipe created: ${newRecipe.title} (ID: ${id})`);
    return newRecipe;
  }

  /**
   * Update recipe by ID
   * @param {Number} id - Recipe ID
   * @param {Object} updateData - Updated recipe data
   * @returns {Object} - Updated recipe
   * @throws {AppError} - If recipe not found
   */
  updateRecipe(id, updateData) {
    const recipes = this.getAllRecipes();
    const index = recipes.findIndex(r => r.id === id);

    if (index === -1) {
      throw new AppError(
        constants.ERROR_MESSAGES.RECIPE_NOT_FOUND,
        constants.STATUS_CODES.NOT_FOUND
      );
    }

    // Merge with existing data, preserving createdAt
    const updatedRecipe = {
      ...recipes[index],
      ...updateData,
      createdAt: recipes[index].createdAt,
      updatedAt: new Date().toISOString(),
    };

    recipes[index] = updatedRecipe;
    this._saveRecipes(recipes);

    logger.info(`Recipe updated: ${updatedRecipe.title} (ID: ${id})`);
    return updatedRecipe;
  }

  /**
   * Delete recipe by ID
   * @param {Number} id - Recipe ID
   * @returns {Object} - Deleted recipe
   * @throws {AppError} - If recipe not found
   */
  deleteRecipe(id) {
    const recipes = this.getAllRecipes();
    const index = recipes.findIndex(r => r.id === id);

    if (index === -1) {
      throw new AppError(
        constants.ERROR_MESSAGES.RECIPE_NOT_FOUND,
        constants.STATUS_CODES.NOT_FOUND
      );
    }

    const deleted = recipes.splice(index, 1)[0];
    this._saveRecipes(recipes);

    logger.info(`Recipe deleted: ${deleted.title} (ID: ${id})`);
    return deleted;
  }

  /**
   * Search recipes by query
   * @param {String} query - Search query
   * @returns {Array} - Matching recipes
   */
  searchRecipes(query) {
    const recipes = this.getAllRecipes();
    const lowerQuery = query.toLowerCase();

    return recipes.filter(r =>
      r.title.toLowerCase().includes(lowerQuery) ||
      r.description?.toLowerCase().includes(lowerQuery) ||
      (r.tags && r.tags.some(t => t.toLowerCase().includes(lowerQuery)))
    );
  }

  /**
   * Save recipes to file
   * @private
   * @param {Array} recipes - Recipes array
   */
  _saveRecipes(recipes) {
    try {
      fs.writeFileSync(
        this.recipesFile,
        JSON.stringify(recipes, null, 2),
        'utf8'
      );
    } catch (error) {
      logger.error(`Failed to save recipes: ${error.message}`);
      throw new AppError(
        constants.ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
        constants.STATUS_CODES.INTERNAL_SERVER_ERROR
      );
    }
  }
}

module.exports = new RecipeService();
