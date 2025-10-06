"use client";
import AdminSidebar from '../../../components/AdminSidebar';
import useSWR from 'swr';
import { api } from '../../../lib/api';

export default function SubscriptionsAdmin() {
  const { data: plans, mutate } = useSWR('/admin/subscriptions', (p)=>api.get(p, true));
  const add = async () => { await api.post('/admin/subscriptions', { name: 'Nuevo', price: 1, access_level: 1 }, true); mutate(); };
  return (
    <div className="flex gap-6">
      <AdminSidebar />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Planes</h1>
          <button className="bg-brand px-3 py-1 rounded" onClick={add}>Añadir</button>
        </div>
        <div className="space-y-2">
          {(plans||[]).map(p => (
            <div key={p.id} className="bg-neutral-900 p-3 rounded flex items-center justify-between">
              <div>{p.name} – ${p.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
