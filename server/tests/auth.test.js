const request = require('supertest');
const express = require('express');
const authRoutes = require('../routes/authRoutes');
const sequelize = require('../config/database');
const User = require('../models/User');

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth routes', () => {
  it('registers a new user', async () => {
    const response = await request(app).post('/api/auth/register').send({ name: 'Test User', email: 'testuser@example.com', password: '123456', role: 'employee' });
    expect(response.status).toBe(201);
    expect(response.body.user.email).toBe('testuser@example.com');
  });

  it('logs in an existing user', async () => {
    const response = await request(app).post('/api/auth/login').send({ email: 'testuser@example.com', password: '123456' });
    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });
});
