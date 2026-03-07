import { NavLink, Outlet } from "react-router-dom";
import { House, PackageSearch, Settings } from "lucide-react";

export default function Layout({ nameCompany }) {
  return (
    <div className="min-h-screen flex w-full">
      <aside className="w-32 border-r flex flex-col items-center justify-center gap-4">
        <div>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "font-bold" : "")}
          >
            <PackageSearch size={40} />
          </NavLink >
        </div>
        <div>
          <NavLink
            to="/config"
            className={({ isActive }) => (isActive ? "font-bold" : "")}
          >
            <Settings size={40} />
          </NavLink>
        </div>
      </aside>
      <main className="flex flex-col w-full items-center">
        <div className="mt-4 mb-4 text-lg font-semibold">
          {nameCompany ? nameCompany : "Sin nombre de empresa"}
        </div>

        <Outlet />
      </main>
    </div>
  );
}
