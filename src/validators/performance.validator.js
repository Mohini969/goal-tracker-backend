const Joi = require('joi');

const createPerformanceSchema = Joi.object({
  userId: Joi.string().required(),
  title: Joi.string().required(),
  category: Joi.string().required(),
  score: Joi.number().required(),
  maxScore: Joi.number().required(),
  date: Joi.date().required(),
  notes: Joi.string().allow(''),
});

module.exports = { createPerformanceSchema };
