"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function VideoCard({ video }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-neutral-900 rounded-lg overflow-hidden">
      <div className="aspect-video bg-neutral-800 flex items-center justify-center text-neutral-500">Thumbnail</div>
      <div className="p-3">
        <Link href={`/videos/${video.id}`} className="font-semibold hover:underline">{video.title}</Link>
        <p className="text-sm text-neutral-400">{video.description?.slice(0, 100)}</p>
        <div className="text-xs text-neutral-500 mt-1">❤ {video.likes_count} · 💬 {video.comments_count} · 👁 {video.views_count}</div>
      </div>
    </motion.div>
  );
}
