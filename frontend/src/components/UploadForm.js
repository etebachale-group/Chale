"use client";
import { useState } from 'react';
import { api } from '../lib/api';

export default function UploadForm() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', title);
    if (file) fd.append('video', file);
    try {
      await api.upload('/videos/upload', fd, true);
      setMessage('Subido');
    } catch (e) { setMessage(e.message || 'Error'); }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Subir video</h1>
      <form className="space-y-3" onSubmit={submit}>
        <input className="w-full px-3 py-2 bg-neutral-800 rounded" placeholder="Título" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <input type="file" accept="video/*" onChange={(e)=>setFile(e.target.files?.[0]||null)} />
        <button className="bg-brand px-4 py-2 rounded">Subir</button>
      </form>
      {message && <p className="mt-3 text-sm text-neutral-300">{message}</p>}
    </div>
  );
}
