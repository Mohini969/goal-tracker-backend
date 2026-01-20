// const nodemailer = require('nodemailer');
// const config = require('./config');
// const logger = require('./logger');
// const transporter = nodemailer.createTransport({
//   host: config.email.host,
//   port: config.email.port,
//   secure: false,
//   auth: {
//     user: config.email.user,
//     pass: config.email.pass,
//   },
// });
// transporter.verify((error, success) => {
//   if (error) {
//     logger.error('Nodemailer verification failed', { error: error.message });
//   } else {
//     logger.info('Nodemailer transport ready');
//   }
// });
// module.exports = transporter;


const nodemailer = require('nodemailer');
const config = require('./config');
const logger = require('./logger');

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: config.email.port === 465, // Gmail: false for 587
  auth: {
    user: config.email.user,
    pass: config.email.pass,
  },
});

transporter.verify((error) => {
  if (error) {
    logger.error('Nodemailer verification failed', { error: error.message });
  } else {
    logger.info('Nodemailer transport ready');
  }
});

module.exports = transporter;

