"use client";
import { useState } from 'react';

export default function CommentBox({ onSend }) {
  const [value, setValue] = useState('');
  return (
    <div className="flex gap-2">
      <input className="flex-1 px-3 py-2 bg-neutral-800 rounded" value={value} onChange={(e)=>setValue(e.target.value)} placeholder="Añadir comentario" />
      <button onClick={()=>{ if(value.trim()) { onSend(value); setValue(''); } }} className="px-3 py-2 bg-brand rounded">Enviar</button>
    </div>
  );
}
