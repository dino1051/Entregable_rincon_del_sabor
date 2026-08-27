import type { z } from "zod";
import { pool } from "../config/db.js";
import type { updateOrdenSchema } from "../schemas/orden.schema.js";


export interface orden{
    id_orden : number;
    fecha_compra : string;
    hora_compra : string;
    monto_total? : any;
    id_cliente: number
}

export type createOrdenInput = Omit<orden, "id_orden">;
export type updateOrdenInput = z.infer<typeof updateOrdenSchema>;

export const ordenModel = {
    findAll: async (): Promise<orden[]> => {
        const { rows } = await pool.query(
            "SELECT * FROM orden ORDER BY id_orden ASC;",
        );
        return rows;
    },
    findById: async (id: number): Promise<orden | null> => {
    const { rows } = await pool.query(
      "SELECT * FROM orden WHERE id_orden = $1;",
      [id],
    );
    return rows[0] || null;
    },
    create: async (dato: createOrdenInput): Promise<orden> => {
    const { fecha_compra, hora_compra, monto_total, id_cliente } = dato;
    const query =
      "INSERT INTO orden (fecha_compra, hora_compra, monto_total, id_cliente) VALUES ($1,$2,$3,$4) RETURNING *;";
    const { rows } = await pool.query(query, [fecha_compra, hora_compra, monto_total, id_cliente]);
    return rows[0];
  },
  update: async (
    id: number,
    dato: updateOrdenInput,
  ): Promise<orden | null> => {
    const { rows } = await pool.query(
      `UPDATE orden
            SET fecha_compra = $1,
            hora_compra = $2,
            monto_total = $3,
            id_cliente = $4
            WHERE id_orden = $5
            RETURNING *;
`,
      [dato.fecha_compra ?? (await pool.query('SELECT fecha_compra FROM orden WHERE id_orden = $1 ',[id])).rows[0].fecha_compra,
        dato.hora_compra ?? (await pool.query('SELECT hora_compra FROM orden WHERE id_orden = $1 ',[id])).rows[0].hora_compra,
        dato.monto_total ?? (await pool.query('SELECT monto_total FROM orden WHERE id_orden = $1 ',[id])).rows[0].monto_total,
        dato.id_cliente ?? (await pool.query('SELECT id_cliente FROM orden WHERE id_orden = $1 ',[id])).rows[0].id_cliente,id]
    );
    return rows[0] || null;
  },
  delete: async (id: number): Promise<boolean> => {
    const { rowCount } = await pool.query(
      "DELETE FROM orden WHERE id_orden = $1;",
      [id],
    );
    return (rowCount ?? 0) > 0;
  },
}