import request from 'supertest';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { connectDB } from '../src/config/db.js';
import { syncModels } from '../src/models/index.js';
import authRoutes from '../src/routes/authRoutes.js';
import videoRoutes from '../src/routes/videoRoutes.js';

dotenv.config({ path: '.env' });
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);

beforeAll(async () => { await connectDB(); await syncModels(); if (!fs.existsSync('uploads')) fs.mkdirSync('uploads'); });

describe('Videos', () => {
  let token;
  it('registers creator and gets token', async () => {
    const email = 'creator+'+Date.now()+'@mail.com';
    await request(app).post('/api/auth/register').send({ username: 'creator'+Date.now(), email, password: 'Pass123!', role: 'creador' });
    const res = await request(app).post('/api/auth/login').send({ email, password: 'Pass123!' });
    token = res.body.token;
    expect(token).toBeTruthy();
  });
  it('uploads a video (mock file)', async () => {
    const tmp = path.join('uploads', 'test.mp4');
    fs.writeFileSync(tmp, 'mock');
    const res = await request(app).post('/api/videos/upload')
      .set('Authorization', `Bearer ${token}`)
      .field('title', 'Test video')
      .attach('video', tmp);
    expect([200,201]).toContain(res.status);
  });
});
