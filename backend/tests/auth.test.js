import request from 'supertest';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from '../src/config/db.js';
import { syncModels } from '../src/models/index.js';
import authRoutes from '../src/routes/authRoutes.js';

dotenv.config({ path: '.env' });
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

beforeAll(async () => { await connectDB(); await syncModels(); });

describe('Auth', () => {
  const email = 'test+' + Date.now() + '@mail.com';
  it('registers a user', async () => {
    const res = await request(app).post('/api/auth/register').send({ username: 'u'+Date.now(), email, password: 'Pass123!' });
    expect(res.status).toBe(201);
  });
  it('logs in the user', async () => {
    const res = await request(app).post('/api/auth/login').send({ email, password: 'Pass123!' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeTruthy();
  });
});
