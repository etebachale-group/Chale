"use client";
import useSWR from 'swr';
import Link from 'next/link';
import { api } from '../lib/api';

export default function LiveList() {
  const { data } = useSWR('/live', api.get);
  const lives = data || [];
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {lives.map(l => (
        <Link key={l.id} href={`/live/${l.id}`} className="bg-neutral-900 p-4 rounded">
          <div className="text-lg font-semibold">{l.title}</div>
          <div className="text-sm text-neutral-400">{l.description}</div>
        </Link>
      ))}
      {lives.length === 0 && <div>No hay lives activos.</div>}
    </div>
  );
}
