const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Ticket = require('./Ticket');
const User = require('./User');

const TicketNote = sequelize.define('TicketNote', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  note: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'ticket_notes',
});

TicketNote.belongsTo(Ticket, { foreignKey: 'ticketId', onDelete: 'CASCADE' });
TicketNote.belongsTo(User, { foreignKey: 'userId', onDelete: 'SET NULL' });
Ticket.hasMany(TicketNote, { foreignKey: 'ticketId', as: 'notes' });
User.hasMany(TicketNote, { foreignKey: 'userId', as: 'notes' });

module.exports = TicketNote;
