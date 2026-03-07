import { useEffect, useState } from "react";

export const Config = ({ nameCompany, setNameCompany }) => {
  const [input, setInput] = useState(nameCompany);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setNameCompany(input);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  useEffect(() => {
    setInput(nameCompany);
  }, [nameCompany]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <p className="text-lg font-semibold">Configuración</p>
      <div className="mt-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <label htmlFor="inputNameCompany">
            Ingrese el nombre de su empresa
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            name="input-name-company"
            id="inputNameCompany"
            className="border rounded px-2 py-1"
          />
          <button className="bg-blue-500 text-white rounded px-4 py-1 mt-2">
            Guardar
          </button>
          {saved && (
            <span className="text-green-600 mt-2">Guardado correctamente</span>
          )}
        </form>
      </div>
    </div>
  );
};
