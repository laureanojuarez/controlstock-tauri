import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-32 border-r">
        <div>
          <Link to="/" className="w-full">
            Home
          </Link>
        </div>
        <div>
          <Link to="/config" className="w-full">
            Configuracion
          </Link>
        </div>
      </aside>
      <Outlet />
    </div>
  );
}
