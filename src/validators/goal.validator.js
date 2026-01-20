const Joi = require('joi');

const createGoalSchema = Joi.object({
  userId: Joi.string().required(),
  title: Joi.string().required(),
  description: Joi.string().required(),
  targetValue: Joi.number().required(),
  currentValue: Joi.number().required(),
  unit: Joi.string().required(),
  deadline: Joi.date().required(),
});

module.exports = { createGoalSchema };
