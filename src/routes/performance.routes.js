
const express = require('express');
const performanceController = require('../controllers/performance.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

// Protect routes
router.use(authMiddleware);

// Create performance
router.post('/', performanceController.createPerformance);

// Get all performance records for a user
router.get('/', performanceController.getPerformanceRecords);

// Update a performance record by ID
router.put('/:id', performanceController.updatePerformance);

// Delete a performance record by ID
router.delete('/:id', performanceController.deletePerformance);

module.exports = router;



// const express = require('express');
// const performanceController = require('../controllers/performance.controller');

// const router = express.Router();

// // POST /api/performance
// router.post('/', performanceController.createPerformance);

// // GET /api/performance?userId=...
// router.get('/', performanceController.getUserPerformance);

// module.exports = router;
