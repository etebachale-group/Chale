"use client";
import useSWR from 'swr';
import { api } from '../lib/api';
import { useEffect, useMemo, useState } from 'react';
import VideoPlayer from './VideoPlayer';

export default function VideoDetail({ id }) {
  const { data: video } = useSWR(`/videos/${id}`, api.get);
  const [comment, setComment] = useState('');
  useEffect(() => { if (id) { api.post(`/videos/${id}/view`, {}); } }, [id]);

  const sendLike = async () => {
    await api.post(`/videos/${id}/like`, {}, true);
  };
  const sendComment = async () => {
    if (!comment.trim()) return;
    await api.post(`/videos/${id}/comment`, { content: comment }, true);
    setComment('');
  };

  const fileBase = useMemo(() => {
    const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    return base.replace(/\/?api$/, '');
  }, []);
  if (!video) return <div>Cargando…</div>;
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        {video.file_path ? (
          <VideoPlayer src={`${fileBase}/${video.file_path}`} poster={video.thumbnail_path ? `${fileBase}/${video.thumbnail_path}` : undefined} />
        ) : (
          <div className="aspect-video bg-black rounded" />
        )}
        <h1 className="text-xl font-bold mt-3">{video.title}</h1>
        <p className="text-neutral-300">{video.description}</p>
        <div className="flex gap-2 mt-2">
          <button onClick={sendLike} className="px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700">Like</button>
        </div>
        <div className="mt-4">
          <h3 className="font-semibold mb-2">Comentarios</h3>
          <div className="flex gap-2">
            <input className="flex-1 px-3 py-2 bg-neutral-800 rounded" value={comment} onChange={(e)=>setComment(e.target.value)} placeholder="Añadir comentario" />
            <button onClick={sendComment} className="px-3 py-2 bg-brand rounded">Enviar</button>
          </div>
        </div>
      </div>
      <aside>
        <div className="text-sm text-neutral-400">Más videos pronto…</div>
      </aside>
    </div>
  );
}
