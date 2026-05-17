/**
 * Environment Configuration
 * Manages environment variables with fallback defaults
 */

module.exports = {
  // Server Configuration
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  HOST: process.env.HOST || 'localhost',

  // Logging Configuration
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  LOG_FORMAT: process.env.LOG_FORMAT || 'combined',

  // CORS Configuration
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  CORS_CREDENTIALS: process.env.CORS_CREDENTIALS === 'true',

  // Rate Limiting
  RATE_LIMIT_ENABLED: process.env.RATE_LIMIT_ENABLED !== 'false',

  // API Configuration
  API_PREFIX: process.env.API_PREFIX || '/api',

  // Get development flag
  isDevelopment() {
    return this.NODE_ENV === 'development';
  },

  // Get production flag
  isProduction() {
    return this.NODE_ENV === 'production';
  },
};
