import { z } from "zod";

export const createPlatilloSchema = z.object({
    nombre_platillo: z.string("Nombre invalido").min(2).trim().min(1),
    descripcion: z.string().min(6),
    precio_unitario: z.number("Precio invalido").positive("Debe ser un valor positivo")
});

export const updatePlatilloSchema = createPlatilloSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes enviar al menos un campo para actualizar",
  });