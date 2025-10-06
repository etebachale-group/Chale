import Link from 'next/link';
export default function AdminSidebar() {
  return (
    <aside className="w-56 shrink-0 bg-neutral-900 rounded p-3 h-fit sticky top-20">
      <div className="font-semibold mb-2">Admin</div>
      <nav className="flex flex-col gap-2 text-sm">
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/users">Usuarios</Link>
        <Link href="/admin/subscriptions">Suscripciones</Link>
      </nav>
    </aside>
  );
}
