import type { Request, Response } from "express";
import { orden_detallesModel } from "../models/orden_detalles.model.js";
import {
  createOrden_detallesSchema,
  updateOrden_detallesSchema,
} from "../schemas/orden_detalles.schema.js";

export async function getOrden_detalles(req: Request, res: Response) {
  // #swagger.tags = ['Orden Detalles']
  // #swagger.summary = 'Ver todos los Orden Detalles'
  try {
    const detalles = await orden_detallesModel.findAll();
    res.json({ total: detalles.length, data: detalles });
  } catch (error) {
    console.error("error al consultar PostgreSQL: ");
    res.status(500).json({
      message: "error al intentar conectar a la base de datos :c",
    });
  }
}

export async function getOrden_detallesById(req: Request, res: Response) {
  // #swagger.tags = ['Orden Detalles']
  // #swagger.summary = 'Buscar Orden Detalles por id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "el Id debe ser numerico" });
      return;
    }
    const detalles = await orden_detallesModel.findById(id);
    if (!detalles) {
      res.status(400).json({ error: "orden_detalles no encontrado" });
      return;
    }
    res.json({ data: detalles });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function postOrden_detalles(req: Request, res: Response) {
  // #swagger.tags = ['Orden Detalles']
  // #swagger.summary = 'Crear un nuevo Orden Detalles'
  try {
      const result = createOrden_detallesSchema.safeParse(req.body);
      console.log(result);
  
      if (!result.success) {
        return res.status(400).json({ error: result.error.issues });
      }
      const newOrden_detalles = await orden_detallesModel.create(result.data);
      res.status(201).json({ data: newOrden_detalles });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
}

export async function putOrden_detalles(req: Request, res: Response) {
  // #swagger.tags = ['Orden Detalles']
  // #swagger.summary = 'Modificar Orden Detalles por Id'
  try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
        return;
      }
  
      const result = updateOrden_detallesSchema.safeParse(req.body);
      if (!result.success) {
        res.status(400).json({ error: result.error.issues });
        return;
      }
  
      const clienteUpdate = await orden_detallesModel.update(id, result.data);
      if (!clienteUpdate) {
        res.status(404).json({ error: "producto no encontrado" });
        return;
      }
      res.json({ data: clienteUpdate });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
}

export async function deleteOrden_detalles(req: Request, res: Response) {
  // #swagger.tags = ['Orden Detalles']
  // #swagger.summary = 'Eliminar Orden Detalles por Id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
    }
    const orden_detallesEliminado = await orden_detallesModel.delete(id);
    if (orden_detallesEliminado) {
      res.status(200).json({ message: "orden_detalles eliminada exitosamente" });
    } else {
      res.status(404).json({ message: "orden_detalles no encontrado" });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}