import { Router } from "express";
import {
  getOrden,
  getOrdenById,
  postOrden,
  putOrden,
  deleteOrden,
} from "../controllers/orden.controller.js";

const ordenRouter:Router = Router();

ordenRouter.get("/", getOrden);
ordenRouter.get("/:id", getOrdenById);
ordenRouter.post("/", postOrden);
ordenRouter.put("/:id", putOrden);
ordenRouter.delete("/:id", deleteOrden);

export default ordenRouter;