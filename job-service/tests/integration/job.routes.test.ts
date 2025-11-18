import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

const getTestToken = async (role: 'employer' | 'candidate' = 'employer') => {
  const email = `job-test-${role}-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email, password: 'password123', full_name: 'Job Test', role });
  const loginRes = await request(app)
    .post('/api/auth/login')
    .send({ email, password: 'password123' });
  return loginRes.body.access_token;
};

describe('Job Service — Integration Tests', () => {
  let employerToken: string;
  beforeAll(async () => {
    await prisma.job.deleteMany({});
    employerToken = await getTestToken('employer');
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /api/jobs should create a job', async () => {
    const res = await request(app)
      .post('/api/jobs')
      .set('Authorization', `Bearer ${employerToken}`)
      .send({
        title: 'Backend Developer',
        description: 'Build microservices',
        requirements: ['Node.js', 'TypeScript'],
        salary: 200000,
        currency: 'RUB',
        location: 'Москва',
        employment_type: 'full_time',
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.message).toBe('Job created successfully');
  });

  it('GET /api/jobs/search should return jobs', async () => {
    const res = await request(app)
      .get('/api/jobs/search')
      .query({ query: 'Backend', location: 'Москва' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('results');
    expect(Array.isArray(res.body.results)).toBe(true);
  });
});