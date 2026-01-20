


const GoalService = require('../services/goal.service');
const asyncHandler = require('../utils/asyncHandler');

exports.createGoal = asyncHandler(async (req, res) => {

  ///❤️❤️👌🏻❤️❤️👌🏻❤️❤️👌🏻❤️❤️👌🏻❤️❤️👌🏻❤️❤️👌🏻
  // const goal = await GoalService.create(req.body);
  const goal = await GoalService.create({
  ...req.body,
  user: req.user._id   // REQUIRED
});

  res.status(201).json({ message: 'Goal created', goal });
});

exports.getGoalsByUser = asyncHandler(async (req, res) => {
  const goals = await GoalService.getByUser(req.query.userId);
  res.status(200).json(goals);
});

exports.updateGoal = asyncHandler(async (req, res) => {
  const goal = await GoalService.update(req.params.id, req.body);
  res.status(200).json({ message: 'Goal updated', goal });
});

exports.deleteGoal = asyncHandler(async (req, res) => {
  await GoalService.delete(req.params.id);
  res.status(200).json({ message: 'Goal deleted' });
});
