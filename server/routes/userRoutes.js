const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

const router = express.Router();
router.use(authenticateToken);
router.get('/agents', authorizeRoles('manager'), userController.getSupportAgents);

module.exports = router;
