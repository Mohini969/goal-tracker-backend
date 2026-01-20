const userService = require('../services/user.service');
const logger = require('../config/logger');

const getMe = async (req, res, next) => {
  try {
    const { userId } = req.query; // later you will use req.user.id from auth middleware

    const user = await userService.getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
    });
  } catch (err) {
    logger.error('GetMe error', { error: err.message });
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(
      users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        role: u.role,
        isEmailVerified: u.isEmailVerified,
      }))
    );
  } catch (err) {
    logger.error('GetAllUsers error', { error: err.message });
    next(err);
  }
};

module.exports = {
  getMe,
  getAllUsers,
};
