import { z } from "zod";

export const createClienteSchema = z.object({
    nombre_cliente: z.string("Nombre invalido").min(2).trim().min(1),
    email:z.email(),
    phone:z.string("Telefono invalido").min(5).trim().min(1),
});

export const updateClienteSchema = createClienteSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes enviar al menos un campo para actualizar",
  });