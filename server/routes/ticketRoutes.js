const express = require('express');
const { body } = require('express-validator');
const ticketController = require('../controllers/ticketController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken);

router.get('/', ticketController.getTickets);
router.get('/:id', ticketController.getTicketById);

router.post(
  '/',
  authorizeRoles('employee'),
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').isIn(['Hardware', 'Software', 'Network', 'Email', 'Access Request', 'Other']).withMessage('Valid category required'),
  body('priority').isIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).withMessage('Valid priority required'),
  ticketController.createTicket,
);

router.put('/:id', ticketController.updateTicket);

router.patch('/:id/status',
  body('status').isIn(['NEW','ASSIGNED','IN_PROGRESS','WAITING_FOR_USER','RESOLVED','CLOSED']).withMessage('Valid status required'),
  ticketController.changeStatus,
);
router.patch('/:id/assign', authorizeRoles('manager'), body('assignedTo').isInt().withMessage('AssignedTo user ID is required'), ticketController.assignTicket);
router.delete('/:id', ticketController.deleteTicket);

router.post('/:id/notes', body('note').notEmpty().withMessage('Note is required'), ticketController.addNote);
router.get('/:id/notes', ticketController.getNotes);

module.exports = router;
