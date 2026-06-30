const request = require('supertest');
const express = require('express');
const authRoutes = require('../routes/authRoutes');
const ticketRoutes = require('../routes/ticketRoutes');
const sequelize = require('../config/database');
const User = require('../models/User');

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/tickets', ticketRoutes);

let token;

beforeAll(async () => {
  await sequelize.sync({ force: true });
  await request(app).post('/api/auth/register').send({ name: 'Ticket User', email: 'ticketuser@example.com', password: '123456', role: 'employee' });
  const response = await request(app).post('/api/auth/login').send({ email: 'ticketuser@example.com', password: '123456' });
  token = response.body.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Ticket routes', () => {
  it('creates a ticket', async () => {
    const response = await request(app)
      .post('/api/tickets')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Test ticket', description: 'A ticket description', category: 'Software', priority: 'HIGH' });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe('Test ticket');
  });
});
