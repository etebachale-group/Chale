"use client";
import AdminSidebar from '../../../components/AdminSidebar';
import useSWR from 'swr';
import { api } from '../../../lib/api';

export default function UsersAdmin() {
  const { data: users } = useSWR('/admin/users', (p)=>api.get(p, true));
  return (
    <div className="flex gap-6">
      <AdminSidebar />
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-4">Usuarios</h1>
        <div className="space-y-2">
          {(users||[]).map(u => (
            <div key={u.id} className="bg-neutral-900 p-3 rounded flex items-center justify-between">
              <div>
                <div className="font-semibold">{u.username} <span className="text-xs text-neutral-400">({u.email})</span></div>
                <div className="text-xs text-neutral-400">Rol: {u.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
