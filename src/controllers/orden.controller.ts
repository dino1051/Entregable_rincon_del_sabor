import type { Request, Response } from "express";
import { ordenModel } from "../models/orden.model.js";
import {
  createOrdenSchema,
  updateOrdenSchema,
} from "../schemas/orden.schema.js";

export async function getOrden(req: Request, res: Response) {
  // #swagger.tags = ['Orden']
  // #swagger.summary = 'Ver todas las Ordenes'
  try {
    const ordenes = await ordenModel.findAll();
    res.json({ totalOrdenes: ordenes.length, data: ordenes });
  } catch (error) {
    console.error("error al consultar PostgreSQL: ");
    res.status(500).json({
      message: "error al intentar conectar a la base de datos :c",
    });
  }
}

export async function getOrdenById(req: Request, res: Response) {
  // #swagger.tags = ['Orden']
  // #swagger.summary = 'Buscar Orden por id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "el Id debe ser numerico" });
      return;
    }
    const orden = await ordenModel.findById(id);
    if (!orden) {
      res.status(400).json({ error: "cliente no encontrado" });
      return;
    }
    res.json({ data: orden });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function postOrden(req: Request, res: Response) {
  // #swagger.tags = ['Orden']
  // #swagger.summary = 'Crear una nueva Orden'
  try {
      const result = createOrdenSchema.safeParse(req.body);
      console.log(result);
  
      if (!result.success) {
        return res.status(400).json({ error: result.error.issues });
      }
      const newOrden = await ordenModel.create(result.data);
      res.status(201).json({ data: newOrden });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
}

export async function putOrden(req: Request, res: Response) {
  // #swagger.tags = ['Orden']
  // #swagger.summary = 'Modificar Orden por Id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
    }
    const ordenUpdate = await ordenModel.update(id, req.body);
    if (!ordenUpdate) {
      res.status(404).json({ error: "orden no encontrada" });
      return;
    }
    res.json({ data: ordenUpdate });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function deleteOrden(req: Request, res: Response) {
  // #swagger.tags = ['Orden']
  // #swagger.summary = 'Eliminar Orden por Id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
    }
    const ordenEliminada = await ordenModel.delete(id);
    if (ordenEliminada) {
      res.status(200).json({ message: "orden eliminada exitosamente" });
    } else {
      res.status(404).json({ message: "orden no encontrada" });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}