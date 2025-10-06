import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const User = sequelize.define('users', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  username: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(200), allowNull: false },
  role: { type: DataTypes.ENUM('usuario', 'creador', 'admin', 'superadmin'), defaultValue: 'usuario' },
  subscription_plan_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
}, { timestamps: true });

export const Video = sequelize.define('videos', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  creator_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  title: { type: DataTypes.STRING(255), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  tags: { type: DataTypes.TEXT, allowNull: true },
  file_path: { type: DataTypes.STRING(500), allowNull: false },
  thumbnail_path: { type: DataTypes.STRING(500), allowNull: true },
  is_live: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_exclusive: { type: DataTypes.BOOLEAN, defaultValue: false },
  price: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  likes_count: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0 },
  comments_count: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0 },
  views_count: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0 },
}, { timestamps: true });

export const Comment = sequelize.define('comments', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  video_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
}, { timestamps: true });

export const Like = sequelize.define('likes', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  video_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
}, { timestamps: true, indexes: [{ unique: true, fields: ['user_id', 'video_id'] }] });

export const View = sequelize.define('views', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
  video_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  ip: { type: DataTypes.STRING(50), allowNull: true },
}, { timestamps: true });

export const SubscriptionPlan = sequelize.define('subscription_plans', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  price: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  currency: { type: DataTypes.STRING(10), allowNull: false, defaultValue: 'XAF' },
  features: { type: DataTypes.TEXT, allowNull: true },
  access_level: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, { timestamps: true });

export const Payment = sequelize.define('payments', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  plan_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
  amount: { type: DataTypes.INTEGER, allowNull: true },
  currency: { type: DataTypes.STRING(10), allowNull: false, defaultValue: 'XAF' },
  provider: { type: DataTypes.STRING(50), allowNull: true },
  provider_reference: { type: DataTypes.STRING(255), allowNull: true },
  status: { type: DataTypes.ENUM('pending', 'completed', 'failed'), defaultValue: 'pending' },
}, { timestamps: true });

// Associations
User.hasMany(Video, { foreignKey: 'creator_id' });
Video.belongsTo(User, { as: 'creator', foreignKey: 'creator_id' });

User.hasMany(Comment, { foreignKey: 'user_id' });
Comment.belongsTo(User, { foreignKey: 'user_id' });
Video.hasMany(Comment, { foreignKey: 'video_id' });
Comment.belongsTo(Video, { foreignKey: 'video_id' });

User.hasMany(Like, { foreignKey: 'user_id' });
Video.hasMany(Like, { foreignKey: 'video_id' });
Like.belongsTo(User, { foreignKey: 'user_id' });
Like.belongsTo(Video, { foreignKey: 'video_id' });

User.hasMany(View, { foreignKey: 'user_id' });
Video.hasMany(View, { foreignKey: 'video_id' });
View.belongsTo(User, { foreignKey: 'user_id' });
View.belongsTo(Video, { foreignKey: 'video_id' });

SubscriptionPlan.hasMany(User, { foreignKey: 'subscription_plan_id' });
User.belongsTo(SubscriptionPlan, { foreignKey: 'subscription_plan_id' });

SubscriptionPlan.hasMany(Payment, { foreignKey: 'plan_id' });
User.hasMany(Payment, { foreignKey: 'user_id' });
Payment.belongsTo(User, { foreignKey: 'user_id' });
Payment.belongsTo(SubscriptionPlan, { foreignKey: 'plan_id' });

// Optional Admin model/table
export const Admin = sequelize.define('admins', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  username: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('superadmin','admin','moderator'), defaultValue: 'admin' },
}, { timestamps: true, createdAt: 'created_at', updatedAt: false });

export async function syncModels() {
  await sequelize.sync();
}
