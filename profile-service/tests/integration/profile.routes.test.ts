import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

const getTestToken = async () => {
  const email = `profile-test-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email, password: 'password123', full_name: 'Profile Test', role: 'candidate' });
  const loginRes = await request(app)
    .post('/api/auth/login')
    .send({ email, password: 'password123' });
  return loginRes.body.access_token;
};

describe('Profile Service — Integration Tests', () => {
  let token: string;
  beforeAll(async () => {
    await prisma.profile.deleteMany({});
    await prisma.resume.deleteMany({});
    token = await getTestToken();
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('PUT /api/profile/passport should update passport', async () => {
    const res = await request(app)
      .put('/api/profile/passport')
      .set('Authorization', `Bearer ${token}`)
      .send({
        series: '4010',
        number: '123456',
        issued_by: 'ГУ МВД',
        issued_date: '2020-01-01',
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Passport data updated successfully');
  });

  it('POST /api/profile/resumes should create resume', async () => {
    const res = await request(app)
      .post('/api/profile/resumes')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Frontend Dev',
        position: 'React Developer',
        skills: ['React', 'TypeScript'],
        experience: [],
        education: [],
        description: 'Test resume',
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });
});