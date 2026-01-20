const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const User = require('../models/User.model');
const Goal = require('../models/Goal.model');

let testUser;
let accessToken;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // create a test user
  testUser = new User({
    name: 'Goal Tester',
    email: `goaltester${Date.now()}@example.com`,
    passwordHash: 'StrongPass123!',
  });
  await testUser.save();

  // login to get JWT
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: testUser.email, password: 'StrongPass123!' });

  accessToken = res.body.tokens.accessToken;
});

afterAll(async () => {
  await Goal.deleteMany({ userId: testUser._id });
  await User.deleteOne({ _id: testUser._id });
  await mongoose.connection.close();
});

describe('Goals API', () => {
  it('should create a new goal', async () => {
    const res = await request(app)
      .post('/api/goals')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        userId: testUser._id,
        title: 'Crack DSA round',
        description: 'Solve 300 quality problems',
        targetValue: 300,
        currentValue: 50,
        unit: 'problems',
        deadline: new Date('2026-03-31'),
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body.goal.title).toBe('Crack DSA round');
  });

  it('should fetch goals for a user', async () => {
    const res = await request(app)
      .get(`/api/goals?userId=${testUser._id}`)
      .set('Authorization', `Bearer ${accessToken}`);

    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
