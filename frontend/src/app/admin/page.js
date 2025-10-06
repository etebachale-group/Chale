import AdminSidebar from '../../components/AdminSidebar';
export default function AdminHome() {
  return (
    <div className="flex gap-6">
      <AdminSidebar />
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-4">Panel de administración</h1>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-neutral-900 p-4 rounded">Usuarios</div>
          <div className="bg-neutral-900 p-4 rounded">Videos</div>
          <div className="bg-neutral-900 p-4 rounded">Ingresos</div>
        </div>
      </div>
    </div>
  );
}
