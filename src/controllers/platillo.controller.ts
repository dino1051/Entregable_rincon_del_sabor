import type { Request, Response } from "express";
import { platilloModel } from "../models/platillo.model.js";
import {
  createPlatilloSchema,
  updatePlatilloSchema,
} from "../schemas/platillo.schema.js";

export async function getPlatillos(req: Request, res: Response) {
  // #swagger.tags = ['Platillos']
  // #swagger.summary = 'Ver todos los Platillos'
  try {
    const platillo = await platilloModel.findAll();
    res.json({ totalPlatillos: platillo.length, data: platillo });
  } catch (error) {
    console.error("error al consultar PostgreSQL: ");
    res.status(500).json({
      message: "error al intentar conectar a la base de datos :c",
    });
  }
}

export async function getPlatilloById(req: Request, res: Response) {
  // #swagger.tags = ['Platillos']
  // #swagger.summary = 'Buscar Platillos por id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "el Id debe ser numerico" });
      return;
    }
    const platillo = await platilloModel.findById(id);
    if (!platillo) {
      res.status(400).json({ error: "platillo no encontrado" });
      return;
    }
    res.json({ data: platillo });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function postPlatillo(req: Request, res: Response) {
  // #swagger.tags = ['Platillos']
  // #swagger.summary = 'Crear un nuevo Platillo'
  try {
      const result = createPlatilloSchema.safeParse(req.body);
      console.log(result);
  
      if (!result.success) {
        return res.status(400).json({ error: result.error.issues });
      }
      const newCliente = await platilloModel.create(result.data);
      res.status(201).json({ data: newCliente });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
}

export async function putPlatillo(req: Request, res: Response) {
  // #swagger.tags = ['Platillos']
  // #swagger.summary = 'Modificar Platillo por Id'
  try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
        return;
      }
  
      const result = updatePlatilloSchema.safeParse(req.body);
      if (!result.success) {
        res.status(400).json({ error: result.error.issues });
        return;
      }
  
      const clienteUpdate = await platilloModel.update(id, result.data);
      if (!clienteUpdate) {
        res.status(404).json({ error: "producto no encontrado" });
        return;
      }
      res.json({ data: clienteUpdate });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
}

export async function deletePlatillo(req: Request, res: Response) {
  // #swagger.tags = ['Platillos']
  // #swagger.summary = 'Eliminar Platillo por Id'
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: "EL ID DEBE SER UN VALOR NUMERICO" });
    }
    const platilloEliminado = await platilloModel.delete(id);
    if (platilloEliminado) {
      res.status(200).json({ message: "platillo eliminado exitosamente" });
    } else {
      res.status(404).json({ message: "platillo no encontrado" });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}