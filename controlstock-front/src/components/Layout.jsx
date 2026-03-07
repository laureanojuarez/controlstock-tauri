import { NavLink, Outlet } from "react-router-dom";

export default function Layout({ nameCompany }) {
  return (
    <div className="min-h-screen flex w-full">
      <aside className="w-32 border-r flex flex-col items-center justify-center gap-4">
        <div>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "font-bold" : "")}
          >
            Home
          </NavLink>
        </div>
        <div>
          <NavLink
            to="/config"
            className={({ isActive }) => (isActive ? "font-bold" : "")}
          >
            Configuracion
          </NavLink>
        </div>
      </aside>
      <main className="flex-1">
        <div className="mb-4 text-lg font-semibold">
          {nameCompany ? nameCompany : "Sin nombre de empresa"}
        </div>

        <Outlet />
      </main>
    </div>
  );
}
