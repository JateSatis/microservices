import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

const getTokens = async () => {
  // Работодатель
  const empEmail = `emp-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email: empEmail, password: '123', full_name: 'Employer', role: 'employer' });
  const empLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: empEmail, password: '123' });
  const employerToken = empLogin.body.access_token;

  // Кандидат
  const candEmail = `cand-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email: candEmail, password: '123', full_name: 'Candidate', role: 'candidate' });
  const candLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: candEmail, password: '123' });
  const candidateToken = candLogin.body.access_token;

  return { employerToken, candidateToken, empEmail, candEmail };
};

describe('Application Service — Integration Tests', () => {
  let employerToken: string, candidateToken: string, jobId: string, resumeId: string;
  beforeAll(async () => {
    await prisma.application.deleteMany({});
    await prisma.job.deleteMany({});
    await prisma.resume.deleteMany({});
    await prisma.profile.deleteMany({});

    const tokens = await getTokens();

    // Создаём вакансию
    const jobRes = await request(app)
      .post('/api/jobs')
      .set('Authorization', `Bearer ${tokens.employerToken}`)
      .send({
        title: 'Test Job',
        description: 'Test',
        requirements: [],
        salary: 100000,
        location: 'Москва',
        employment_type: 'full_time',
      });
    jobId = jobRes.body.id;

    // Создаём резюме
    const resumeRes = await request(app)
      .post('/api/profile/resumes')
      .set('Authorization', `Bearer ${tokens.candidateToken}`)
      .send({
        title: 'Test Resume',
        position: 'Test',
        skills: [],
        experience: [],
        education: [],
      });
    resumeId = resumeRes.body.id;

    employerToken = tokens.employerToken;
    candidateToken = tokens.candidateToken;
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /api/applications should submit application', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${candidateToken}`)
      .send({ job_id: jobId, resume_id: resumeId });
    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe('pending');
  });

  it('POST /api/applications/:id/accept should accept application', async () => {
    // Сначала создаём отклик
    const appRes = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${candidateToken}`)
      .send({ job_id: jobId, resume_id: resumeId });
    const appId = appRes.body.id;

    // Принимаем
    const res = await request(app)
      .post(`/api/applications/${appId}/accept`)
      .set('Authorization', `Bearer ${employerToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('accepted');
  });
});