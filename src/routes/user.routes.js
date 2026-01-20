const express = require('express');
const userController = require('../controllers/user.controller');

const router = express.Router();

// GET /api/users/me  (for now, takes userId from query just to test)
router.get('/me', userController.getMe);


// GET /api/users  – list all users (temp, dev only)
router.get('/', userController.getAllUsers);

module.exports = router;
