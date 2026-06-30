const { Op, fn, col } = require('sequelize');
const Ticket = require('../models/Ticket');
const User = require('../models/User');

exports.summary = async (req, res) => {
  const totalTickets = await Ticket.count();
  const openTickets = await Ticket.count({ where: { status: { [Op.notIn]: ['RESOLVED', 'CLOSED'] } } });
  const assignedTickets = await Ticket.count({ where: { status: 'ASSIGNED' } });
  const inProgressTickets = await Ticket.count({ where: { status: 'IN_PROGRESS' } });
  const resolvedTickets = await Ticket.count({ where: { status: 'RESOLVED' } } );
  const delayedTickets = await Ticket.count({
    where: {
      status: { [Op.not]: 'CLOSED' },
      createdAt: { [Op.lt]: new Date(Date.now() - 72 * 60 * 60 * 1000) },
    },
  });

  res.json({ totalTickets, openTickets, assignedTickets, inProgressTickets, resolvedTickets, delayedTickets });
};

exports.stats = async (req, res) => {
  const statusData = await Ticket.findAll({
    attributes: ['status', [fn('COUNT', col('status')), 'count']],
    group: ['status'],
  });

  const priorityData = await Ticket.findAll({
    attributes: ['priority', [fn('COUNT', col('priority')), 'count']],
    group: ['priority'],
  });

  res.json({ statusData, priorityData });
};
