import { v4 as uuidv4 } from 'uuid';

// In-memory mock store for live sessions during dev
const lives = new Map();

export async function startLive(req, res, next) {
  try {
    const id = uuidv4();
    const streamKey = uuidv4().replace(/-/g, '');
    const meta = {
      id,
      user_id: req.user.id,
      title: req.body.title || 'Live',
      description: req.body.description || '',
      streamKey,
      rtmpUrl: process.env.RTMP_URL,
      hlsUrl: `${process.env.HLS_BASE_URL}/live/${id}.m3u8`,
      created_at: new Date().toISOString(),
      active: true,
    };
    lives.set(id, meta);
    res.status(201).json(meta);
  } catch (err) { next(err); }
}

export async function listLives(req, res, next) {
  try { res.json([...lives.values()].filter(l => l.active)); } catch (err) { next(err); }
}

export async function getLive(req, res, next) {
  try {
    const meta = lives.get(req.params.id);
    if (!meta) return res.status(404).json({ message: 'Not found' });
    res.json(meta);
  } catch (err) { next(err); }
}
