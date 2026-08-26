import { pool } from "../config/db.js";

export interface orden_detalles{
    id_orden_detalles : number;
    cantidad_platillos : number;
    subtotal : number;
    id_platillo : number;
    id_orden : number;
}

export type createOrden_detallesInput = Omit<orden_detalles, "id_orden_detalles">;
export type updateOrden_detallesInput = Partial<createOrden_detallesInput>;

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
    const { cantidad_platillos, subtotal, id_platillo, id_orden } = dato;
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
      [dato.cantidad_platillos, dato.subtotal, dato.id_platillo, dato.id_orden, id],
    );
    return rows[0] || null;
  },
  delete: async (id: number): Promise<boolean> => {
    const { rowCount } = await pool.query(
      "DELETE FROM orden_detalles WHERE id_orden_detalles = $1;",
      [id],
    );
    return (rowCount ?? 0) > 0;
  },
}
