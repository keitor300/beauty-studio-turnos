import { z } from "zod";

export const bookingSchema = z.object({
  serviceId: z.string().min(1, "Elegi un servicio."),
  professionalId: z.string().optional().nullable(),
  startAt: z.string().datetime({ offset: true }),
  firstName: z.string().min(2, "Ingresa tu nombre."),
  lastName: z.string().min(2, "Ingresa tu apellido."),
  phone: z.string().min(8, "Ingresa un telefono valido."),
  email: z.string().email("Ingresa un email valido.").optional().or(z.literal("")),
  comment: z.string().max(500).optional(),
  acceptedPolicy: z.literal(true, {
    error: () => "Tenes que aceptar la politica de turnos.",
  }),
  source: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmContent: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  message: z.string().min(10).max(1000),
});

export const leadSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  sourcePage: z.string().optional(),
});
