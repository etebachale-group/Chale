import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import { syncModels, SubscriptionPlan, User, Video } from '../models/index.js';

dotenv.config();

async function run() {
  await connectDB();
  await syncModels();
  const planCount = await SubscriptionPlan.count();
  if (planCount === 0) {
    await SubscriptionPlan.bulkCreate([
      { name: 'Gratis', price: 0, access_level: 0, description: 'Acceso básico con anuncios' },
      { name: 'Básico', price: 4.99, access_level: 1, description: 'Acceso sin anuncios' },
      { name: 'Exclusivo', price: 9.99, access_level: 2, description: 'Contenido exclusivo' },
    ]);
    console.log('Seeded plans');
  }
  const superExists = await User.findOne({ where: { email: 'superadmin@chale.local' } });
  if (!superExists) {
    const hash = await bcrypt.hash('Admin123!', 10);
    await User.create({ username: 'superadmin', email: 'superadmin@chale.local', password: hash, role: 'superadmin' });
    console.log('Seeded superadmin');
  }
  const user = await User.findOne();
  const countVideos = await Video.count();
  if (countVideos === 0 && user) {
    await Video.bulkCreate([
      { creator_id: user.id, title: 'Demo 1', description: 'Video demo', tags: 'demo,fun', file_path: 'uploads/demo1.mp4' },
      { creator_id: user.id, title: 'Demo 2', description: 'Video demo', tags: 'demo,fun', file_path: 'uploads/demo2.mp4' },
      { creator_id: user.id, title: 'Demo 3', description: 'Video demo', tags: 'demo,fun', file_path: 'uploads/demo3.mp4' },
      { creator_id: user.id, title: 'Demo 4', description: 'Video demo', tags: 'demo,fun', file_path: 'uploads/demo4.mp4' },
      { creator_id: user.id, title: 'Demo 5', description: 'Video demo', tags: 'demo,fun', file_path: 'uploads/demo5.mp4' },
    ]);
    console.log('Seeded videos');
  }
  process.exit(0);
}

run().catch((e) => { console.error(e); process.exit(1); });
