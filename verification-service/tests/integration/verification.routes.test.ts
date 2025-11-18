import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

const getTestToken = async () => {
  const email = `verif-test-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email, password: '123', full_name: 'Verifier', role: 'candidate' });
  const loginRes = await request(app)
    .post('/api/auth/login')
    .send({ email, password: '123' });
  return loginRes.body.access_token;
};

describe('Verification Service — Integration Tests', () => {
  let token: string;
  beforeAll(async () => {
    await prisma.verification.deleteMany({});
    token = await getTestToken();
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /api/verification/passport should submit verification', async () => {
    const res = await request(app)
      .post('/api/verification/passport')
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: 'Иван',
        last_name: 'Иванов',
        middle_name: 'Иванович',
        series: '4010',
        number: '123456',
        issued_by: 'ГУ МВД',
        issued_date: '2020-01-01',
        citizenship: 'RU',
      });
    expect(res.statusCode).toBe(202);
    expect(res.body.status).toBe('pending');
    expect(res.body.verification_id).toBeDefined();
  });

  it('GET /api/verification/passport/:id should return verification status', async () => {
    const createRes = await request(app)
      .post('/api/verification/passport')
      .set('Authorization', `Bearer ${token}`)
      .send({
        first_name: 'Анна',
        last_name: 'Петрова',
        series: '4011',
        number: '654321',
        issued_by: 'ОВД',
        issued_date: '2019-05-10',
        citizenship: 'RU',
      });
    const verifId = createRes.body.verification_id;

    // Ждём ~1.5 сек, пока заглушка обработает
    await new Promise(r => setTimeout(r, 1500));

    const res = await request(app)
      .get(`/api/verification/passport/${verifId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(['pending', 'verified', 'rejected']).toContain(res.body.status);
  });
});