import { Router } from "express";
import {
  getPlatillos,
  getPlatilloById,
  postPlatillo,
  putPlatillo,
  deletePlatillo,
} from "../controllers/platillo.controller.js";

const platillosRouter:Router = Router();

platillosRouter.get("/", getPlatillos);
platillosRouter.get("/:id", getPlatilloById);
platillosRouter.post("/", postPlatillo);
platillosRouter.put("/:id", putPlatillo);
platillosRouter.delete("/:id", deletePlatillo);

export default platillosRouter;