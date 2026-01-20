// const express = require('express');
// const goalController = require('../controllers/goal.controller');

// const router = express.Router();

// // POST /api/goals
// router.post('/', goalController.createGoal);

// // GET /api/goals?userId=...
// router.get('/', goalController.getUserGoals);

// module.exports = router;


const express = require('express');
const goalController = require('../controllers/goal.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();
router.use(authMiddleware);

router.post('/', goalController.createGoal);
router.get('/', goalController.getGoalsByUser);
router.put('/:id', goalController.updateGoal);
router.delete('/:id', goalController.deleteGoal);

module.exports = router;
