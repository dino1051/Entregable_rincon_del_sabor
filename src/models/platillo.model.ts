import type { z } from "zod";
import { pool } from "../config/db.js";
import type { updatePlatilloSchema } from "../schemas/platillo.schema.js";

export interface platillo{
    id_platillo : number;
    nombre_platillo : string;
    descripcion : string;
    precio_unitario : number;
}

export type createPlatilloInput = Omit<platillo, "id_platillo">;
export type updatePlatilloInput = z.infer<typeof updatePlatilloSchema>;

export const platilloModel = {
    findAll: async (): Promise<platillo[]> => {
        const { rows } = await pool.query(
            "SELECT * FROM platillo ORDER BY id_platillo ASC;",
        );
        return rows;
    },
    findById: async (id: number): Promise<platillo | null> => {
    const { rows } = await pool.query(
      "SELECT * FROM platillo WHERE id_platillo = $1;",
      [id],
    );
    return rows[0] || null;
    },
    create: async (dato: createPlatilloInput): Promise<platillo> => {
    const { nombre_platillo, descripcion, precio_unitario } = dato;
    const query =
      "INSERT INTO platillo (nombre_platillo, descripcion, precio_unitario) VALUES ($1,$2,$3) RETURNING *;";
    const { rows } = await pool.query(query, [nombre_platillo, descripcion, precio_unitario]);
    return rows[0];
  },
  update: async (
    id: number,
    dato: updatePlatilloInput,
  ): Promise<platillo | null> => {
    const { rows } = await pool.query(
      `UPDATE platillo
            SET nombre_platillo = $1,
            descripcion = $2,
            precio_unitario = $3
            WHERE id_platillo = $4
            RETURNING *;
`,
      [dato.nombre_platillo ?? (await pool.query('SELECT nombre_platillo FROM platillo WHERE id_platillo = $1 ',[id])).rows[0].nombre_platillo,
        dato.descripcion ?? (await pool.query('SELECT descripcion FROM platillo WHERE id_platillo = $1 ',[id])).rows[0].descripcion,
        dato.precio_unitario ?? (await pool.query('SELECT precio_unitario FROM cliente WHERE id_platillo = $1 ',[id])).rows[0].precio_unitario,id],
    );
    return rows[0] || null;
  },
  delete: async (id: number): Promise<boolean> => {
    const { rowCount } = await pool.query(
      "DELETE FROM platillo WHERE id_platillo = $1;",
      [id],
    );
    return (rowCount ?? 0) > 0;
  },
}