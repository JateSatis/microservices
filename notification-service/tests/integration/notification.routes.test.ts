import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

const getTestToken = async () => {
  const email = `notif-test-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email, password: '123', full_name: 'Notifier', role: 'candidate' });
  const loginRes = await request(app)
    .post('/api/auth/login')
    .send({ email, password: '123' });
  return loginRes.body.access_token;
};

describe('Notification Service — Integration Tests', () => {
  let token: string, userId: string;
  beforeAll(async () => {
    await prisma.device.deleteMany({});
    const email = `notif-${Date.now()}@example.com`;
    const regRes = await request(app)
      .post('/api/auth/register')
      .send({ email, password: '123', full_name: 'Test', role: 'candidate' });
    userId = regRes.body.id;
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email, password: '123' });
    token = loginRes.body.access_token;
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /api/notifications/register should register device', async () => {
    const res = await request(app)
      .post("/api/notifications/register")
      .set("Authorization", `Bearer ${token}`)
      .send({ device_id: "ff206acd6389aec0" });
    expect(res.statusCode).toBe(200);
    expect(res.body.device_id).toBe("ff206acd6389aec0");
  });

  it('POST /api/notifications/disable should disable push', async () => {
    await request(app)
      .post("/api/notifications/register")
      .set("Authorization", `Bearer ${token}`)
      .send({ device_id: "ff206acd6389aec0" });

    const res = await request(app)
      .post("/api/notifications/disable")
      .set("Authorization", `Bearer ${token}`)
      .send({ device_id: "ff206acd6389aec0" });
    expect(res.statusCode).toBe(200);
    expect(res.body.push_enabled).toBe(false);
  });

  it('POST /api/notifications/send should send (stub)', async () => {
    const res = await request(app)
      .post('/api/notifications/send')
      .set('Authorization', `Bearer ${token}`)
      .send({
        user_id: userId,
        title: 'Test',
        body: 'Hello',
        type: 'test',
        data: {},
      });
    expect(res.statusCode).toBe(202);
    expect(res.body.status).toBe('sent');
  });
});