"use client";
import useSWR from 'swr';
import { api } from '../../lib/api';

export default function ProfilePage() {
  const { data } = useSWR('/auth/me', (p)=>api.get(p, true));
  if (!data) return <div>Cargando…</div>;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Perfil</h1>
      <div className="bg-neutral-900 p-4 rounded">
        <div>Usuario: {data.username}</div>
        <div>Email: {data.email}</div>
        <div>Rol: {data.role}</div>
      </div>
    </div>
  );
}
