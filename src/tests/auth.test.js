const request = require('supertest');
const app = require('../app');

describe('Auth API', () => {
  it('should register a new user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Khusi',
      email: `khusi${Date.now()}@example.com`,
      password: 'StrongPass123!',
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body.user).toHaveProperty('_id');
  });

  it('should login the user', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'khusi@example.com',
      password: 'StrongPass123!',
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body.tokens).toHaveProperty('accessToken');
  });
});
