import { NavLink, Outlet } from "react-router-dom";
import { Copyleft, LayoutDashboard, Package, Settings } from "lucide-react";

export default function Layout({ nameCompany }) {
  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-all duration-300 shadow-sm z-10 relative">
        <div>
          {/* Logo / Brand Area */}
          <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100">
            <div className="flex items-center gap-3 text-indigo-600">
              <Package size={28} className="drop-shadow-sm" />
              <span className="font-bold text-xl hidden lg:block tracking-tight text-slate-900">
                StockFlow
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-2 px-3 py-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${isActive
                  ? "bg-indigo-50 text-indigo-700 font-medium shadow-sm ring-1 ring-indigo-100"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <LayoutDashboard
                size={22}
                className="group-hover:scale-110 transition-transform duration-200"
              />
              <span className="hidden lg:block">Catálogo</span>
            </NavLink>

            <NavLink
              to="/config"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${isActive
                  ? "bg-indigo-50 text-indigo-700 font-medium shadow-sm ring-1 ring-indigo-100"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Settings
                size={22}
                className="group-hover:rotate-90 transition-transform duration-300"
              />
              <span className="hidden lg:block">Configuración</span>
            </NavLink>
          </nav>
        </div>

        {/* User / Bottom area */}
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 justify-center lg:justify-start lg:px-2">
            <div className="w-8 h-8 rounded-full bg-linear-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
              {nameCompany ? nameCompany.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="hidden lg:flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-slate-700 truncate">
                {nameCompany || "Mi Empresa"}
              </span>
              <span className="text-xs text-slate-400">Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Subtle background glow effect (Glassmorphism inspired) */}
        <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-indigo-50/50 to-transparent -z-10 pointer-events-none"></div>

        {/* Header / Topbar */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200/60 bg-white/60 backdrop-blur-md sticky top-0 z-20">
          <h1 className="text-lg font-semibold tracking-tight text-slate-800">
            Gestión de Inventario
          </h1>
          {/* Add right side elements here if needed later (e.g. notifications, search) */}
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full h-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
