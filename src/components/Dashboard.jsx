import PerfilUsuario from './PerfilUsuario';

function Dashboard() {
  return (
    <div className="dashboard-content">
      <PerfilUsuario />
      <Outlet />
    </div>
  );
}