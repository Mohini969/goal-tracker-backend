

const PerformanceService = require('../services/performance.service');
const asyncHandler = require('../utils/asyncHandler');

exports.createPerformance = asyncHandler(async (req, res) => {
  // const record = await PerformanceService.create(req.body);
  const record = await PerformanceService.create({
  ...req.body,
  user: req.user._id
});

  res.status(201).json({ message: 'Performance record created', record });
});

exports.getPerformanceRecords = asyncHandler(async (req, res) => {
  const records = await PerformanceService.getByUser(req.query.userId);
  res.status(200).json(records);
});

exports.updatePerformance = asyncHandler(async (req, res) => {
  const record = await PerformanceService.update(req.params.id, req.body);
  res.status(200).json({ message: 'Performance record updated', record });
});

exports.deletePerformance = asyncHandler(async (req, res) => {
  await PerformanceService.delete(req.params.id);
  res.status(200).json({ message: 'Performance record deleted' });
});
