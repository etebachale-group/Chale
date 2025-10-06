import { Payment, SubscriptionPlan, User } from '../models/index.js';

export async function subscribe(req, res, next) {
  try {
    const { plan_id, provider = 'mock' } = req.body;
    const plan = await SubscriptionPlan.findByPk(plan_id);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
  const payment = await Payment.create({ user_id: req.user.id, plan_id, provider, amount: plan.price, status: 'completed', provider_reference: 'MOCK-' + Date.now() });
    await User.update({ subscription_plan_id: plan_id }, { where: { id: req.user.id } });
    res.status(201).json({ payment, message: 'Subscription activated' });
  } catch (err) { next(err); }
}
