// const Goal = require('../models/Goal.model');

// const createGoal = async ({
//   userId,
//   title,
//   description,
//   targetValue,
//   currentValue,
//   unit,
//   deadline,
// }) => {
//   const goal = await Goal.create({
//     user: userId,
//     title,
//     description,
//     targetValue,
//     currentValue,
//     unit,
//     deadline,
//   });
//   return goal;
// };

// const getGoalsForUser = (userId) => {
//   return Goal.find({ user: userId })
//     .sort({ createdAt: -1 })
//     .lean();
// };

// module.exports = {
//   createGoal,
//   getGoalsForUser,
// };


const Goal = require('../models/Goal.model');
const ApiError = require('../utils/ApiError');

exports.create = async (data) => {
  return await Goal.create(data);
};

exports.getByUser = async (userId) => {
  return await Goal.find({ userId }).sort({ deadline: 1 });
};

exports.update = async (id, data) => {
  const goal = await Goal.findByIdAndUpdate(id, data, { new: true });
  if (!goal) throw new ApiError(404, 'Goal not found');
  return goal;
};

exports.delete = async (id) => {
  const goal = await Goal.findByIdAndDelete(id);
  if (!goal) throw new ApiError(404, 'Goal not found');
};
