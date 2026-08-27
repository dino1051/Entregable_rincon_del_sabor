import type { z } from "zod";
import { pool } from "../config/db.js";
import type { 
  updateOrden_detallesSchema,
  createOrden_detallesSchema
 } from "../schemas/orden_detalles.schema.js";

export interface orden_detalles{
    id_orden_detalles : number;
    cantidad_platillos : number;
    subtotal : number;
    id_platillo : number;
    id_orden : number;
}

export interface createOrden_detalles{
    cantidad_platillos : number;
    id_platillo : number;
    id_orden : number;
}
export type updateOrden_detallesInput = z.infer<typeof updateOrden_detallesSchema>;
export type createOrden_detallesTransaction = Omit<orden_detalles, "id_platillo">;
export type createOrden_detallesInput = z.infer<typeof createOrden_detallesSchema>;

export const orden_detallesModel = {
    findAll: async (): Promise<orden_detalles[]> => {
        const { rows } = await pool.query(
            "SELECT * FROM orden_detalles ORDER BY id_orden_detalles ASC;",
        );
        return rows;
    },
    findById: async (id: number): Promise<orden_detalles | null> => {
    const { rows } = await pool.query(
      "SELECT * FROM orden_detalles WHERE id_orden_detalles = $1;",
      [id],
    );
    return rows[0] || null;
    },
    create: async (dato: createOrden_detallesInput): Promise<orden_detalles> => {
    const { cantidad_platillos, id_platillo, id_orden } = dato;
    const precio_unitario = (await pool.query('SELECT precio_unitario FROM platillo WHERE id_platillo = $1 ',[dato.id_platillo])).rows[0].precio_unitario;
    const subtotal = precio_unitario*dato.cantidad_platillos;
    const query =
      "INSERT INTO orden_detalles (cantidad_platillos, subtotal, id_platillo, id_orden) VALUES ($1,$2,$3,$4) RETURNING *;";
    const { rows } = await pool.query(query, [cantidad_platillos, subtotal, id_platillo, id_orden]);
    return rows[0];
  },
  update: async (
    id: number,
    dato: updateOrden_detallesInput,
  ): Promise<orden_detalles | null> => {
    const { rows } = await pool.query(
      `UPDATE orden_detalles
            SET cantidad_platillos = $1,
            subtotal = $2,
            id_platillo = $3,
            id_orden = $4
            WHERE id_orden_detalles = $5
            RETURNING *;
`,
      [dato.cantidad_platillos ?? (await pool.query('SELECT cantidad_platillos FROM orden_detalles WHERE id_orden_detalles = $1 ',[id])).rows[0].cantidad_platillos,
        dato.subtotal ?? (await pool.query('SELECT subtotal FROM orden_detalles WHERE id_orden_detalles = $1 ',[id])).rows[0].subtotal,
        dato.id_platillo ?? (await pool.query('SELECT id_platillo FROM orden_detalles WHERE id_orden_detalles = $1 ',[id])).rows[0].id_platillo,
      dato.id_orden ?? (await pool.query('SELECT id_orden FROM orden_detalles WHERE id_orden_detalles = $1 ',[id])).rows[0].id_orden,id]
    );
    return rows[0] || null;
  },
  delete: async (id: number): Promise<boolean> => {
    const { rowCount } = await pool.query(
      "DELETE FROM orden_detalles WHERE id_orden_detalles = $1;",
      [id]
    );
    return (rowCount ?? 0) > 0;
  }
  // createTransaction: async (
  //   id: number,
  //   dato: createOrden_detallesInput,
  // ): Promise<orden_detalles | null> =>{
  //   const orden = await pool.query('')
  // }
}
