import type { z } from "zod";
import { pool } from "../config/db.js";
import type { updateClienteSchema } from "../schemas/cliente.schema.js";


export interface cliente{
    id_cliente : number;
    nombre_cliente : string;
    email : string;
    phone : string;
}

export type createClienteInput = Omit<cliente, "id_cliente">;
export type updateClienteInput = z.infer<typeof updateClienteSchema>;

export const clienteModel = {
    findAll: async (): Promise<cliente[]> => {
        const { rows } = await pool.query(
            "SELECT * FROM cliente ORDER BY id_cliente ASC;",
        );
        return rows;
    },
    findById: async (id: number): Promise<cliente | null> => {
    const { rows } = await pool.query(
      "SELECT * FROM cliente WHERE id_cliente = $1;",
      [id],
    );
    return rows[0] || null;
    },
    create: async (dato: createClienteInput): Promise<cliente> => {
    const { nombre_cliente, email, phone } = dato;
    const query =
      "INSERT INTO cliente (nombre_cliente, email, phone) VALUES ($1,$2,$3) RETURNING *;";
    const { rows } = await pool.query(query, [nombre_cliente, email, phone]);
    return rows[0];
  },
  update: async (
    id: number,
    dato: updateClienteInput,
  ): Promise<cliente | null> => {
    const { rows } = await pool.query(
      `UPDATE cliente
            SET nombre_cliente = $1,
            email = $2,
            phone = $3
            WHERE id_cliente = $4
            RETURNING *;
`,
      [dato.nombre_cliente ?? (await pool.query('SELECT nombre_cliente FROM cliente WHERE id_cliente = $1 ',[id])).rows[0].nombre_cliente,
        dato.email ?? (await pool.query('SELECT email FROM cliente WHERE id_cliente = $1 ',[id])).rows[0].email,
        dato.phone ?? (await pool.query('SELECT phone FROM cliente WHERE id_cliente = $1 ',[id])).rows[0].phone,id]
    );
    return rows[0] || null;
  },
  delete: async (id: number): Promise<boolean> => {
    const { rowCount } = await pool.query(
      "DELETE FROM cliente WHERE id_cliente = $1;",
      [id],
    );
    return (rowCount ?? 0) > 0;
  },
}