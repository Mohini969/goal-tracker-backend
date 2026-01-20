const User = require('../models/User.model');

const getUserById = (id) => {
  if (!id) return null;
  return User.findById(id);
};

const getAllUsers = () => {
  return User.find().sort({ createdAt: -1 });
};

module.exports = {
  getUserById,
  getAllUsers,
};
