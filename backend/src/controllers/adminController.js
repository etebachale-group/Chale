import { User, SubscriptionPlan, Video } from '../models/index.js';

export async function listUsers(req, res, next) {
  try { const users = await User.findAll({ attributes: ['id','username','email','role','subscription_plan_id','created_at'] }); res.json(users); } catch (err) { next(err); }
}

export async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { role, subscription_plan_id } = req.body;
    await User.update({ role, subscription_plan_id }, { where: { id } });
    res.json({ message: 'Updated' });
  } catch (err) { next(err); }
}

export async function createAdmin(req, res, next) {
  try {
    const { id } = req.body; // promote existing user
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.update({ role: 'admin' });
    res.status(201).json({ message: 'Promoted to admin' });
  } catch (err) { next(err); }
}

export async function managePlans(req, res, next) {
  try {
    if (req.method === 'GET') {
      const plans = await SubscriptionPlan.findAll();
      return res.json(plans);
    }
    if (req.method === 'POST') {
      const { name, price = 0, currency = 'XAF', features = null, access_level = 1, description } = req.body;
      const plan = await SubscriptionPlan.create({ name, price, currency, features, access_level, description });
      return res.status(201).json(plan);
    }
    if (req.method === 'PUT') {
      const { id } = req.params;
      await SubscriptionPlan.update(req.body, { where: { id } });
      return res.json({ message: 'Updated' });
    }
    if (req.method === 'DELETE') {
      const { id } = req.params;
      await SubscriptionPlan.destroy({ where: { id } });
      return res.json({ message: 'Deleted' });
    }
    res.status(405).json({ message: 'Method not allowed' });
  } catch (err) { next(err); }
}

export async function listVideosAdmin(req, res, next) {
  try {
    const vids = await Video.findAll({ order: [['created_at', 'DESC']] });
    res.json(vids);
  } catch (err) { next(err); }
}

export async function deleteVideoAdmin(req, res, next) {
  try {
    const { id } = req.params;
    await Video.destroy({ where: { id } });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
}
