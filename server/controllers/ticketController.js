const { validationResult } = require('express-validator');
const { Op } = require('sequelize');
const Ticket = require('../models/Ticket');
const TicketNote = require('../models/TicketNote');
const User = require('../models/User');
const { canTransition } = require('../services/statusWorkflow');

function buildTicketFilters(query, user) {
  const filters = {};
  if (user.role === 'employee') {
    filters.createdBy = user.id;
  }
  if (query.status) {
    filters.status = query.status;
  }
  if (query.category) {
    filters.category = query.category;
  }
  if (query.priority) {
    filters.priority = query.priority;
  }
  if (query.assignedTo && user.role === 'manager') {
    filters.assignedTo = query.assignedTo;
  }
  if (query.search) {
    filters.title = { [Op.like]: `%${query.search}%` };
  }
  return filters;
}

exports.getTickets = async (req, res) => {
  const user = req.user;
  const filters = buildTicketFilters(req.query, user);

  try {
    const tickets = await Ticket.findAll({
      where: filters,
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch tickets' });
  }
};

exports.getTicketById = async (req, res) => {
  const user = req.user;
  const ticket = await Ticket.findByPk(req.params.id, {
    include: [
      { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
      { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
      { model: TicketNote, as: 'notes', include: [{ model: User, attributes: ['id', 'name', 'email'] }] },
    ],
  });

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (user.role === 'employee' && ticket.createdBy !== user.id) {
    return res.status(403).json({ message: 'Not authorized to view this ticket' });
  }

  if (user.role === 'support_agent' && ticket.assignedTo !== user.id) {
    return res.status(403).json({ message: 'Not authorized to view this ticket' });
  }

  res.json(ticket);
};

exports.createTicket = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const ticket = await Ticket.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      priority: req.body.priority,
      createdBy: req.user.id,
    });
    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create ticket' });
  }
};

exports.updateTicket = async (req, res) => {
  const ticket = await Ticket.findByPk(req.params.id);
  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (req.user.role === 'employee' && ticket.createdBy !== req.user.id) {
    return res.status(403).json({ message: 'Not authorized to update this ticket' });
  }

  const { title, description, category, priority } = req.body;
  ticket.title = title || ticket.title;
  ticket.description = description || ticket.description;
  ticket.category = category || ticket.category;
  ticket.priority = priority || ticket.priority;

  await ticket.save();
  res.json(ticket);
};

exports.changeStatus = async (req, res) => {
  const ticket = await Ticket.findByPk(req.params.id);
  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  const nextStatus = req.body.status;
  if (!canTransition(ticket.status, nextStatus)) {
    return res.status(400).json({ message: 'Invalid status transition' });
  }

  ticket.status = nextStatus;
  if (nextStatus === 'RESOLVED') {
    ticket.resolvedAt = new Date();
  }
  if (nextStatus === 'CLOSED') {
    ticket.closedAt = new Date();
  }

  await ticket.save();
  res.json(ticket);
};

exports.assignTicket = async (req, res) => {
  const ticket = await Ticket.findByPk(req.params.id);
  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  const { assignedTo } = req.body;
  const user = await User.findByPk(assignedTo);
  if (!user || user.role !== 'support_agent') {
    return res.status(400).json({ message: 'Assigned user must be a support agent' });
  }

  ticket.assignedTo = assignedTo;
  if (ticket.status === 'NEW') {
    ticket.status = 'ASSIGNED';
  }
  await ticket.save();
  res.json(ticket);
};

exports.deleteTicket = async (req, res) => {
  const ticket = await Ticket.findByPk(req.params.id);
  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  if (req.user.role !== 'manager' && ticket.createdBy !== req.user.id) {
    return res.status(403).json({ message: 'Not authorized to delete this ticket' });
  }

  await ticket.destroy();
  res.json({ message: 'Ticket deleted successfully' });
};

exports.addNote = async (req, res) => {
  const ticket = await Ticket.findByPk(req.params.id);
  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  const note = await TicketNote.create({
    ticketId: ticket.id,
    userId: req.user.id,
    note: req.body.note,
  });

  res.status(201).json(note);
};

exports.getNotes = async (req, res) => {
  const ticket = await Ticket.findByPk(req.params.id);
  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  const notes = await TicketNote.findAll({
    where: { ticketId: ticket.id },
    include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    order: [['createdAt', 'ASC']],
  });

  res.json(notes);
};
