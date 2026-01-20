const User = require('../models/User.model');
const tokenService = require('./token.service');
const emailService = require('./email.service'); // ✅ FIX: This was missing!

class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

const register = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(400, 'Email already registered');
  }

  const user = new User({
    name,
    email,
    passwordHash: password, // correct field ✔
  });

  await user.save();

  // Make sure this now works because emailService exists
  await emailService.sendWelcomeEmail({ 
    to: user.email, 
    name: user.name 
  });

  const tokens = await tokenService.buildAuthTokens(user, '0.0.0.0');

  return { user, tokens };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await user.isPasswordMatch(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const tokens = await tokenService.buildAuthTokens(user, '0.0.0.0');

  return { user, tokens };
};

module.exports = {
  register,
  login,
  ApiError,
};
