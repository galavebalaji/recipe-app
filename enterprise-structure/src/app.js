/**
 * Express Application Setup
 * Configures all middleware, routes, and error handling
 */

const express = require('express');
const environment = require('./config/environment');
const { corsConfig } = require('./middleware/corsConfig');
const { requestLogger } = require('./middleware/requestLogger');
const { errorHandler } = require('./middleware/errorHandler');
const constants = require('./config/constants');
const logger = require('./config/logger');

// Import routes
const recipeRoutes = require('./routes/v1/recipes');

/**
 * Create and configure Express app
 */
function createApp() {
  const app = express();

  // ========== Built-in Middleware ==========
  // Body parser for JSON
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ limit: '10mb', extended: true }));

  // Static files
  app.use(express.static('public'));

  // ========== Custom Middleware ==========
  // CORS configuration
  app.use(corsConfig);

  // Request logging
  app.use(requestLogger);

  // ========== API Routes ==========
  const apiVersion = constants.API.VERSION;
  app.use(`${environment.API_PREFIX}/${apiVersion}/recipes`, recipeRoutes);

  // ========== Health Check Route ==========
  app.get('/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: apiVersion,
    });
  });

  // ========== 404 Handler ==========
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      statusCode: 404,
      message: 'Route not found',
      path: req.path,
    });
  });

  // ========== Error Handler ==========
  // Must be last middleware
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
