// const express = require('express');
// const authRoutes = require('./auth.routes');
// const router = express.Router();
// router.use('/auth', authRoutes); // /api/auth/...
// module.exports = router;



const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');        // Note: user.routes.js (not users.routes.js)
const performanceRoutes = require('./performance.routes');
const goalRoutes = require('./goal.routes');

const router = express.Router();

// Mount sub-routes
router.use('/auth', authRoutes);             // /api/auth/...
router.use('/users', userRoutes);           // /api/users/...
router.use('/performance', performanceRoutes); // /api/performance/...
router.use('/goals', goalRoutes);           // /api/goals/...

module.exports = router;
