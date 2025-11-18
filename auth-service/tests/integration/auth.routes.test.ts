import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

describe('Auth Service Integration', () => {
  beforeAll(async () => {
    // Очистим БД перед тестами (если нужно)
    await prisma.user.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /api/auth/register should create a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'password123',
        full_name: 'Test User',
        role: 'candidate',
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toBe('test@example.com');
    expect(res.body.role).toBe('candidate');
  });

  it('POST /api/auth/login should return JWT token for valid credentials', async () => {
    // Сначала регистрируем
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'login-test@example.com',
        password: 'password123',
        full_name: 'Login Test',
        role: 'candidate',
      });

    // Потом логинимся
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'login-test@example.com',
        password: 'password123',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('access_token');
    expect(res.body.expires_in).toBe(3600);
  });

  it('POST /api/auth/login should return 401 for invalid password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'wrong',
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe('Неверный email или пароль');
  });

  it('POST /api/auth/register should return 400 for invalid email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'not-an-email',
        password: '123',
        full_name: 'Bad User',
        role: 'candidate',
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.errors).toBeDefined();
  });
});