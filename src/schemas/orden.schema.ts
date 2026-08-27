import { z } from "zod";

export const createOrdenSchema = z.object({
    fecha_compra : z.string().trim().min(1),
    hora_compra : z.string().trim().min(1),
    monto_total: z.number().optional(),
    id_cliente: z.number()
});

export const updateOrdenSchema = createOrdenSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes enviar al menos un campo para actualizar",
  });