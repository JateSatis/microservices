import request from 'supertest';
import app from '../../src/app';
import prisma from '../../src/config/database';

// Используем ту же логику, что и в application-service (создаём вакансию + отклик)
const setupForReview = async () => {
  const candEmail = `rev-cand-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email: candEmail, password: '123', full_name: 'Reviewer', role: 'candidate' });
  const candLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: candEmail, password: '123' });
  const candidateToken = candLogin.body.access_token;

  const empEmail = `rev-emp-${Date.now()}@example.com`;
  await request(app)
    .post('/api/auth/register')
    .send({ email: empEmail, password: '123', full_name: 'Employer', role: 'employer' });
  const empLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: empEmail, password: '123' });
  const employerToken = empLogin.body.access_token;

  // Вакансия
  const jobRes = await request(app)
    .post('/api/jobs')
    .set('Authorization', `Bearer ${employerToken}`)
    .send({
      title: 'Review Test Job',
      description: 'Test',
      requirements: [],
      salary: 100000,
      location: 'Москва',
      employment_type: 'full_time',
    });
  const jobId = jobRes.body.id;

  // Резюме
  const resumeRes = await request(app)
    .post('/api/profile/resumes')
    .set('Authorization', `Bearer ${candidateToken}`)
    .send({
      title: 'Review Resume',
      position: 'Test',
      skills: [],
      experience: [],
      education: [],
    });
  const resumeId = resumeRes.body.id;

  // Отклик
  const appRes = await request(app)
    .post('/api/applications')
    .set('Authorization', `Bearer ${candidateToken}`)
    .send({ job_id: jobId, resume_id: resumeId });

  return { candidateToken, jobId };
};

describe('Review Service — Integration Tests', () => {
  let candidateToken: string, jobId: string;
  beforeAll(async () => {
    await prisma.review.deleteMany({});
    const setup = await setupForReview();
    candidateToken = setup.candidateToken;
    jobId = setup.jobId;
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('POST /api/reviews should create review', async () => {
    const res = await request(app)
      .post('/api/reviews')
      .set('Authorization', `Bearer ${candidateToken}`)
      .send({
        job_id: jobId,
        rating: 4,
        comment: 'Good job!',
        is_anonymous: false,
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.rating).toBe(4);
  });

  it('PUT /api/reviews/:id should update review', async () => {
    const createRes = await request(app)
      .post('/api/reviews')
      .set('Authorization', `Bearer ${candidateToken}`)
      .send({
        job_id: jobId,
        rating: 3,
        comment: 'OK',
        is_anonymous: false,
      });
    const reviewId = createRes.body.id;

    const updateRes = await request(app)
      .put(`/api/reviews/${reviewId}`)
      .set('Authorization', `Bearer ${candidateToken}`)
      .send({ rating: 5, comment: 'Great!' });
    expect(updateRes.statusCode).toBe(200);
    expect(updateRes.body.rating).toBe(5);
  });
});