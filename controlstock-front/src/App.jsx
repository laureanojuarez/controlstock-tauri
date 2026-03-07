import { useState } from "react";
import "./App.css";
import { Config } from "./components/Config";
import { Home } from "./components/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";

function App() {
  const [nameCompany, setNameCompany] = useState(
    () => localStorage.getItem("nameCompany") || "",
  );

  const handleSetNameCompany = (name) => {
    setNameCompany(name);
    localStorage.setItem("nameCompany", name);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout nameCompany={nameCompany} />}>
          <Route index element={<Home />} />
          <Route
            path="config"
            element={
              <Config
                nameCompany={nameCompany}
                setNameCompany={handleSetNameCompany}
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
