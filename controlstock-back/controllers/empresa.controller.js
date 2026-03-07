import { Empresa } from "../models/Empresa.js";

export const createEmpresa = async (req, res) => {
  try {
    const { name, password } = req.body;
    const newEmpresa = await Empresa.create({ name, password });
    res.json(newEmpresa);
  } catch (error) {
    console.error("Error creating empresa:", error);
    res.status(500).json({ error: "Error creating empresa" });
  }
};

export const getEmpresas = async (req, res) => {
  const empresas = await Empresa.findAll();
  res.json(empresas);
};
