import { Router } from "express";
import {
  createEmpresa,
  getEmpresas,
} from "../controllers/empresa.controller.js";

const router = Router();

router.post("/", createEmpresa);
router.get("/", getEmpresas);

export default router;
