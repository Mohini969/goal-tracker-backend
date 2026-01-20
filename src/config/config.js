// const dotenv = require('dotenv');
// dotenv.config();

// const env = process.env.NODE_ENV || 'development';

// const config = {
//   env,
//   isDev: env === 'development',
//   isProd: env === 'production',
//   port: process.env.PORT || 5001,

//   mongo: {
//     uri: process.env.MONGO_URI,
//   },

//   jwt: {
//     accessSecret: process.env.JWT_ACCESS_SECRET,
//     refreshSecret: process.env.JWT_REFRESH_SECRET,
//     accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
//     refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
//   },

//   email: {
//     host: process.env.EMAIL_HOST,
//     port: Number(process.env.EMAIL_PORT) || 587,
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// };

// module.exports = config;


// const path = require('path');
// const dotenv = require('dotenv');
// require('dotenv').config({ path: path.resolve(__dirname, '../.env') });


// dotenv.config();

// const env = process.env.NODE_ENV || 'development';

// const config = {
//   env,
//   isDev: env === 'development',
//   isProd: env === 'production',
//   port: process.env.PORT || 5001,

//   mongo: {
//     uri: process.env.MONGO_URI,
//   },

//   jwt: {
//     accessSecret: process.env.JWT_ACCESS_SECRET,    // <-- make sure names match
//     refreshSecret: process.env.JWT_REFRESH_SECRET,  // <-- same here
//     accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
//     refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
//   },

//   email: {
//     host: process.env.EMAIL_HOST,
//     port: Number(process.env.EMAIL_PORT) || 587,
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//     secure: false, // keep false for testing
//   },
// };

// module.exports = config;



const path = require('path');
require('dotenv').config({
  path: path.resolve(__dirname, '../../.env')   // <-- correct location
});

const env = process.env.NODE_ENV || 'development';

module.exports = {
  env,
  isDev: env === 'development',
  isProd: env === 'production',
  port: process.env.PORT || 5001,

  mongo: {
    uri: process.env.MONGO_URI,
  },

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },

  email: {
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
    secure: false,
  },
};

