import { Router } from "express";
import {
  getOrden_detalles,
  getOrden_detallesById,
  postOrden_detalles,
  putOrden_detalles,
  deleteOrden_detalles,
} from "../controllers/orden_detalles.controller.js";

const orden_detallesRouter:Router = Router();

orden_detallesRouter.get("/", getOrden_detalles);
orden_detallesRouter.get("/:id", getOrden_detallesById);
orden_detallesRouter.post("/", postOrden_detalles);
orden_detallesRouter.put("/:id", putOrden_detalles);
orden_detallesRouter.delete("/:id", deleteOrden_detalles);

export default orden_detallesRouter;