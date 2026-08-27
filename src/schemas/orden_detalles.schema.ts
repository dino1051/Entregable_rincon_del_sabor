import { z } from "zod";

export const createOrden_detallesSchema = z.object({
    cantidad_platillos : z.number(),
    subtotal: z.number().optional(),
    id_platillo : z.number(),
    id_orden : z.number()
});

export const updateOrden_detallesSchema = createOrden_detallesSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes enviar al menos un campo para actualizar",
  });
