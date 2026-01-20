const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
const User = require('../models/User.model');
const PerformanceRecord = require('../models/PerformanceRecord.model');

let testUser;
let accessToken;

beforeAll(async () => {
  // Connect to MongoDB (use your test DB if possible)
  await mongoose.connect(process.env.MONGO_URI);

  // Create a test user
  testUser = new User({
    name: 'Test User',
    email: `testuser${Date.now()}@example.com`,
    passwordHash: 'StrongPass123!',
  });
  await testUser.save();

  // Login to get access token
  const res = await request(app)
    .post('/api/auth/login')
    .send({
      email: testUser.email,
      password: 'StrongPass123!',
    });

  accessToken = res.body.tokens.accessToken;
});

afterAll(async () => {
  // Clean up test data
  await PerformanceRecord.deleteMany({ userId: testUser._id });
  await User.deleteOne({ _id: testUser._id });
  await mongoose.connection.close();
});

describe('Performance API', () => {
  it('should create a performance record', async () => {
    const res = await request(app)
      .post('/api/performance')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        userId: testUser._id,
        title: 'DSA practice session',
        category: 'coding',
        score: 90,
        maxScore: 100,
        date: new Date(),
        notes: 'Solved 5 medium problems',
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('record');
    expect(res.body.record.title).toBe('DSA practice session');
  });

  it('should fetch performance records for a user', async () => {
    const res = await request(app)
      .get(`/api/performance?userId=${testUser._id}`)
      .set('Authorization', `Bearer ${accessToken}`);

    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
