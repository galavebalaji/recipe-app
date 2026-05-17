/**
 * Logger Configuration
 * Winston logger setup for structured logging
 */

const fs = require('fs');
const path = require('path');
const environment = require('./environment');
const constants = require('./constants');

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

/**
 * Simple logger implementation
 * In production, use Winston or similar
 */
class Logger {
  constructor() {
    this.level = environment.LOG_LEVEL;
  }

  /**
   * Log error messages
   */
  error(message, error = null) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ERROR: ${message}`;
    console.error(logEntry);

    if (error) {
      console.error(error);
    }

    this._writeToFile('error', logEntry);
  }

  /**
   * Log warning messages
   */
  warn(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] WARN: ${message}`;
    console.warn(logEntry);
    this._writeToFile('warn', logEntry);
  }

  /**
   * Log info messages
   */
  info(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] INFO: ${message}`;
    console.log(logEntry);
    this._writeToFile('info', logEntry);
  }

  /**
   * Log debug messages
   */
  debug(message) {
    if (environment.isDevelopment()) {
      const timestamp = new Date().toISOString();
      const logEntry = `[${timestamp}] DEBUG: ${message}`;
      console.debug(logEntry);
    }
  }

  /**
   * Log HTTP requests
   */
  logRequest(method, url, statusCode, responseTime) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${method} ${url} - ${statusCode} - ${responseTime}ms`;
    this.info(logEntry);
  }

  /**
   * Write log to file
   */
  _writeToFile(level, message) {
    if (environment.isProduction()) {
      const logFile = path.join(logsDir, `${level}.log`);
      fs.appendFileSync(logFile, message + '\n');
    }
  }
}

module.exports = new Logger();
