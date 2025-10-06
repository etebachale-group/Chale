import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Op } from 'sequelize';
import { Video, Like, Comment, View } from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function uploadVideo(req, res, next) {
  try {
    const { title, description = '', tags = '', is_exclusive = false, price = null } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Video file required' });
    if (!title) return res.status(400).json({ message: 'Title required' });

    const video = await Video.create({
      creator_id: req.user.id,
      title,
      description,
      tags,
      file_path: req.file.path.replace(/\\/g, '/'),
      thumbnail_path: req.body.thumbnail_path || null,
      is_exclusive: String(is_exclusive) === 'true' || is_exclusive === true,
      price: price ? Number(price) : 0,
    });
    res.status(201).json(video);
  } catch (err) { next(err); }
}

export async function listVideos(req, res, next) {
  try {
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const offset = Number(req.query.offset) || 0;
    const videos = await Video.findAll({ limit, offset, order: [['created_at', 'DESC']] });
    res.json(videos);
  } catch (err) { next(err); }
}

export async function getVideo(req, res, next) {
  try {
    const video = await Video.findByPk(req.params.id);
    if (!video) return res.status(404).json({ message: 'Not found' });
    res.json(video);
  } catch (err) { next(err); }
}

export async function toggleLike(req, res, next) {
  try {
    const { id } = req.params;
    const existing = await Like.findOne({ where: { user_id: req.user.id, video_id: id } });
    if (existing) {
      await existing.destroy();
      try { await Video.increment({ likes_count: -1 }, { where: { id } }); } catch {}
      return res.json({ liked: false });
    }
    await Like.create({ user_id: req.user.id, video_id: id });
    try { await Video.increment({ likes_count: 1 }, { where: { id } }); } catch {}
    res.json({ liked: true });
  } catch (err) { next(err); }
}

export async function addComment(req, res, next) {
  try {
    const { id } = req.params;
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).json({ message: 'Empty comment' });
  const comment = await Comment.create({ user_id: req.user.id, video_id: id, content: content.trim().slice(0, 1000) });
  try { await Video.increment({ comments_count: 1 }, { where: { id } }); } catch {}
    res.status(201).json(comment);
  } catch (err) { next(err); }
}

export async function registerView(req, res, next) {
  try {
    const { id } = req.params;
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || null;
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const exists = await View.findOne({ where: { video_id: id, ip, created_at: { [Op.gte]: since } } });
    if (!exists) {
      await View.create({ user_id: req.user?.id ?? null, video_id: id, ip });
      try { await Video.increment({ views_count: 1 }, { where: { id } }); } catch {}
    }
    res.json({ counted: !exists });
  } catch (err) { next(err); }
}
