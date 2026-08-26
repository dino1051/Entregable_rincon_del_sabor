import { Router } from "express";
import {
  getClientes,
  getClienteById,
  postCliente,
  putCliente,
  deleteCliente,
} from "../controllers/cliente.controller.js";

const clientesRouter:Router = Router();

clientesRouter.get("/", getClientes);
clientesRouter.get("/:id", getClienteById);
clientesRouter.post("/", postCliente);
clientesRouter.put("/:id", putCliente);
clientesRouter.delete("/:id", deleteCliente);

export default clientesRouter;