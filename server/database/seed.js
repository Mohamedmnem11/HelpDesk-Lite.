const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const User = require('../models/User');
const Ticket = require('../models/Ticket');
const TicketNote = require('../models/TicketNote');

async function seed() {
  await sequelize.sync({ force: true });

  const password = await bcrypt.hash('123456', 10);

  const employee = await User.create({
    name: 'Employee User',
    email: 'employee@test.com',
    password,
    role: 'employee',
  });

  const agent = await User.create({
    name: 'Support Agent',
    email: 'agent@test.com',
    password,
    role: 'support_agent',
  });

  const manager = await User.create({
    name: 'Manager User',
    email: 'manager@test.com',
    password,
    role: 'manager',
  });

  const tickets = await Promise.all([
    Ticket.create({
      title: 'Email access blocked',
      description: 'I cannot access my corporate email account on laptop.',
      category: 'Email',
      priority: 'HIGH',
      status: 'NEW',
      createdBy: employee.id,
    }),
    Ticket.create({
      title: 'VPN not connecting',
      description: 'The VPN client fails to connect since this morning.',
      category: 'Network',
      priority: 'CRITICAL',
      status: 'ASSIGNED',
      createdBy: employee.id,
      assignedTo: agent.id,
    }),
    Ticket.create({
      title: 'Laptop battery issue',
      description: 'Battery drains very quickly after full charge.',
      category: 'Hardware',
      priority: 'MEDIUM',
      status: 'IN_PROGRESS',
      createdBy: employee.id,
      assignedTo: agent.id,
    }),
    Ticket.create({
      title: 'Software installation request',
      description: 'Need Photoshop installed on workstation.',
      category: 'Software',
      priority: 'LOW',
      status: 'RESOLVED',
      createdBy: employee.id,
      assignedTo: agent.id,
      resolvedAt: new Date(),
    }),
  ]);

  await TicketNote.bulkCreate([
    {
      ticketId: tickets[1].id,
      userId: agent.id,
      note: 'Assigned to support agent for VPN troubleshooting.',
    },
    {
      ticketId: tickets[2].id,
      userId: agent.id,
      note: 'Investigating battery issue and checking warranty.',
    },
    {
      ticketId: tickets[3].id,
      userId: agent.id,
      note: 'Resolved by installing required driver update.',
    },
  ]);

  console.log('Seeding complete');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
