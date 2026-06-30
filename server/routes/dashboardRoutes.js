const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken);
router.get('/summary', authorizeRoles('manager', 'support_agent', 'employee'), dashboardController.summary);
router.get('/stats', authorizeRoles('manager', 'support_agent', 'employee'), dashboardController.stats);

module.exports = router;
