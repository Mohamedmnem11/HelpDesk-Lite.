const sequelize = require('../config/database');
const User = require('../models/User');
const Ticket = require('../models/Ticket');
const TicketNote = require('../models/TicketNote');

async function syncDatabase() {
  await sequelize.sync({ alter: true });
  console.log('Database synced successfully');
}

module.exports = syncDatabase;
