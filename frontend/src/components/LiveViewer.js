"use client";
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { api } from '../lib/api';
import { io } from 'socket.io-client';

export default function LiveViewer({ id }) {
  const { data: live } = useSWR(`/live/${id}`, api.get);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [viewers, setViewers] = useState(0);

  useEffect(() => {
    const s = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000');
    s.emit('join_live', id);
    s.on('new_message', (m) => setMessages((x)=>[...x, m]));
    s.on('viewer_count', (n) => setViewers(n));
    setSocket(s);
    return () => { s.emit('leave_live', id); s.disconnect(); };
  }, [id]);

  const send = () => { if (!input.trim()) return; socket?.emit('new_message', { liveId: id, message: input, user: 'anon' }); setInput(''); };

  if (!live) return <div>Cargando…</div>;
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="aspect-video bg-black rounded" />
        <div className="mt-2 text-sm text-neutral-400">Espectadores: {viewers}</div>
      </div>
      <aside className="bg-neutral-900 rounded p-3 flex flex-col h-[70vh]">
        <div className="font-semibold mb-2">Chat</div>
        <div className="flex-1 overflow-auto space-y-1 text-sm">
          {messages.map((m,i)=> <div key={i}><span className="text-neutral-400">{m.user}:</span> {m.message}</div>)}
        </div>
        <div className="flex gap-2 mt-2">
          <input className="flex-1 px-2 py-1 bg-neutral-800 rounded" value={input} onChange={(e)=>setInput(e.target.value)} />
          <button onClick={send} className="px-3 py-1 bg-brand rounded">Enviar</button>
        </div>
      </aside>
    </div>
  );
}
