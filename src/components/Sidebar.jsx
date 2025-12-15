export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <i className="fas fa-calendar-check"></i>
        <h1>10BarberStudio</h1>
      </div>

      <ul className="nav-links">
        <li><a className="active"><i className="fas fa-home"></i> Inicio</a></li>
        <li><a><i className="fas fa-calendar-alt"></i> Barberos</a></li>
        <li><a><i className="fas fa-users"></i> Clientes</a></li>
        <li><a><i className="fas fa-user-md"></i> Perfil</a></li>
        <li><a><i className="fas fa-cog"></i> Configuración</a></li>
      </ul>
    </aside>
  );
}
