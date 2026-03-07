import { sequelize } from "./db.js";
import express from "express";
import { PORT } from "./config.js";

import "./models/Empresa.js";
import "./models/Productos.js";

// Routes
import empresaRoutes from "./routes/Empresa.routes.js";

const app = express();

app.use(express.json());
app.use("/empresa", empresaRoutes);

try {
  await sequelize.sync();
  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });
} catch (error) {
  console.error("Unable to connect to the database:", error);
}
