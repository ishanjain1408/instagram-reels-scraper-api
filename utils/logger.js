// utils/logger.js
const levels = ['error', 'warn', 'info', 'debug'];

function log(level, message, ...args) {
  if (!levels.includes(level)) {
    level = 'info';
  }
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}`, ...args);
}

module.exports = {
  error: (msg, ...args) => log('error', msg, ...args),
  warn: (msg, ...args) => log('warn', msg, ...args),
  info: (msg, ...args) => log('info', msg, ...args),
  debug: (msg, ...args) => log('debug', msg, ...args),
};
