import { useEffect, useState } from "react";
import { CheckCircle2, Building2, Save } from "lucide-react";

export const Config = ({ nameCompany, setNameCompany }) => {
  const [input, setInput] = useState(nameCompany);
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate a tiny delay for the animation effect
    setTimeout(() => {
      setNameCompany(input);
      setSaved(true);
      setIsSaving(false);
      setTimeout(() => setSaved(false), 3000);
    }, 400);
  };

  useEffect(() => {
    setInput(nameCompany);
  }, [nameCompany]);

  return (
    <div className="flex flex-col h-full space-y-6 animate-in fade-in duration-500 max-w-3xl">
      {/* Header Area */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Configuración</h1>
        <p className="text-slate-500 text-sm mt-1">Administra las preferencias generales de tu negocio.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Settings Section */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Building2 size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Perfil de la Empresa</h2>
              <p className="text-sm text-slate-500">Información básica que se mostrará en la aplicación.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 max-w-md">
              <label htmlFor="inputNameCompany" className="block text-sm font-semibold text-slate-700">
                Nombre de la Empresa
              </label>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                name="input-name-company"
                id="inputNameCompany"
                placeholder="Ej. Mi Negocio S.A."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-800"
              />
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button
                type="submit"
                disabled={isSaving || saved || input === nameCompany}
                className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white px-6 py-2.5 rounded-xl font-medium shadow-sm shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[140px]"
              >
                {isSaving ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Guardando...</span>
                  </div>
                ) : saved ? (
                  <div className="flex items-center gap-2 animate-in zoom-in duration-200">
                    <CheckCircle2 size={18} />
                    <span>¡Guardado!</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Save size={18} />
                    <span>Guardar Cambios</span>
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
