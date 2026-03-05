import { useState } from "react";

export const Config = () => {
  const [nameCompany, setNameCompany] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };
  return (
    <div className="flex">
      <p>Configuracion</p>
      <div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="inputNameCompany">
            Ingrese el nombre de su empresa
          </label>
          <input
            type="text"
            value={nameCompany}
            onChange={(e) => setNameCompany(e.target.value)}
            name="input-name-company"
            id="inputNameCompany"
          />
          <button>Guardar</button>
        </form>
      </div>
    </div>
  );
};
