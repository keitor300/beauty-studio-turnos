import type { MetadataRoute } from "next";
import { services } from "@/config/site";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/servicios", "/turnos", "/nosotras", "/resultados", "/preguntas-frecuentes", "/contacto", "/politicas"];
  return [
    ...routes.map((route) => ({
      url: `${env.siteUrl}${route}`,
      lastModified: new Date(),
    })),
    ...services.map((service) => ({
      url: `${env.siteUrl}/servicios/${service.slug}`,
      lastModified: new Date(),
    })),
  ];
}
