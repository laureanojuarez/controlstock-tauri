import { sequelize } from "./db.js";
import express from "express";
import { PORT } from "./config.js";
import cors from "cors";

import "./models/Empresa.js";
import "./models/Productos.js";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
import empresaRoutes from "./routes/empresa.routes.js";
import productosRoutes from "./routes/productos.routes.js";

app.use("/empresa", empresaRoutes);
app.use("/productos", productosRoutes);

try {
  await sequelize.sync();
  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });
} catch (error) {
  console.error("Unable to connect to the database:", error);
}
