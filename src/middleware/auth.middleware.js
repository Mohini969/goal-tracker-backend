const jwt = require('jsonwebtoken');
const config = require('../config/config');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Unauthorized: No token provided');
    }

    const token = authHeader.split(' ')[1];
    console.log("TOKEN RECEIVED:", token);

    const decoded = jwt.verify(token, config.jwt.accessSecret);

    // const decoded = jwt.verify(token, config.jwt.secret);

    const user = await User.findById(decoded.sub);
    if (!user) throw new ApiError(401, 'Unauthorized: User not found');

    req.user = user; // attach user to request
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = authenticate;
