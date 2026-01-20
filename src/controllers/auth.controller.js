const authService = require('../services/auth.service');
const logger = require('../config/logger');

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const result = await authService.register({ name, email, password });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: result.user._id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
      },
      tokens: result.tokens,
    });
  } catch (err) {
    logger.error('Register error', { error: err.message });
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const result = await authService.login({ email, password });

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: result.user._id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
      },
      tokens: result.tokens,
    });
  } catch (err) {
    logger.error('Login error', { error: err.message });
    next(err);
  }
};

module.exports = {
  register,
  login,
};
