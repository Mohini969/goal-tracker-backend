// const PerformanceRecord = require('../models/PerformanceRecord.model');

// const createRecord = async ({
//   userId,
//   title,
//   category,
//   score,
//   maxScore,
//   date,
//   notes,
// }) => {
//   const record = await PerformanceRecord.create({
//     user: userId,
//     title,
//     category,
//     score,
//     maxScore,
//     date,
//     notes,
//   });
//   return record;
// };

// const getRecordsForUser = (userId) => {
//   return PerformanceRecord.find({ user: userId })
//     .sort({ date: -1 })
//     .lean();
// };

// module.exports = {
//   createRecord,
//   getRecordsForUser,
// };


const PerformanceRecord = require('../models/PerformanceRecord.model');
const ApiError = require('../utils/ApiError');

exports.create = async (data) => {
  return await PerformanceRecord.create(data);
};

exports.getByUser = async (userId) => {
  return await PerformanceRecord.find({ userId }).sort({ date: -1 });
};

exports.update = async (id, data) => {
  const record = await PerformanceRecord.findByIdAndUpdate(id, data, { new: true });
  if (!record) throw new ApiError(404, 'Performance record not found');
  return record;
};

exports.delete = async (id) => {
  const record = await PerformanceRecord.findByIdAndDelete(id);
  if (!record) throw new ApiError(404, 'Performance record not found');
};
