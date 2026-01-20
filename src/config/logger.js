const { createLogger, format, transports } = require('winston');
const path = require('path');
const config = require('./config');

const logFormat = format.printf(({ level, message, timestamp, stack }) => {
  const base = `${timestamp} [${level}]: ${message}`;
  return stack ? `${base}\n${stack}` : base;
});

const logger = createLogger({
  level: config.isDev ? 'debug' : 'info',
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    logFormat
  ),
  transports: [
    new transports.Console({
      format: format.combine(format.colorize(), format.timestamp(), logFormat),
    }),
    new transports.File({
      filename: path.join(__dirname, '../../logs/app.log'),
      level: 'info',
    }),
  ],
  exitOnError: false,
});

module.exports = logger;
