import type { Request, Response } from "express";
import { clienteModel } from "../models/cliente.model.js";
import {
  createClienteSchema,
  updateClienteSchema
} from "../schemas/cliente.schema.js";

export async function getClientes(req: Request, res: Response) {
  // #swagger.tags = ['Clientes']
  // #swagger.summary = 'Ver todos los Clientes'
  try {
    const cliente = await clienteModel.findAll();
    res.json({ totalClientes: cliente.length, data: cliente });
  } catch (error) {
    console.error("error al consultar PostgreSQL: ");
    res.status(500).json({
      message: "error al intentar conectar a la base de datos :c",
    });
  }
}

export async function getClienteById(req: Request, res: Response) {
  // #swagger.tags = ['Clientes']
  // #swagger.summary = 'Buscar clientes por id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "el Id debe ser numerico" });
      return;
    }
    const cliente = await clienteModel.findById(id);
    if (!cliente) {
      res.status(400).json({ error: "cliente no encontrado" });
      return;
    }
    res.json({ data: cliente });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function postCliente(req: Request, res: Response) {
  // #swagger.tags = ['Clientes']
  // #swagger.summary = 'Crear un nuevo Cliente'
  try {
    const result = createClienteSchema.safeParse(req.body);
    console.log(result);

    if (!result.success) {
      return res.status(400).json({ error: result.error.issues });
    }
    const newCliente = await clienteModel.create(result.data);
    res.status(201).json({ data: newCliente });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function putCliente(req: Request, res: Response) {
  // #swagger.tags = ['Clientes']
  // #swagger.summary = 'Modificar Cliente por Id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
      return;
    }

    const result = updateClienteSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({ error: result.error.issues });
      return;
    }

    const clienteUpdate = await clienteModel.update(id, result.data);
    if (!clienteUpdate) {
      res.status(404).json({ error: "cliente no encontrado" });
      return;
    }
    res.json({ data: clienteUpdate });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteCliente(req: Request, res: Response) {
  // #swagger.tags = ['Clientes']
  // #swagger.summary = 'Eliminar cliente por Id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
    }
    const clienteEliminado = await clienteModel.delete(id);
    if (clienteEliminado) {
      res.status(200).json({ message: "cliente eliminada exitosamente" });
    } else {
      res.status(404).json({ message: "cliente no encontrado" });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}