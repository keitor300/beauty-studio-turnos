# Beauty Studio Turnos

Web premium para centro de belleza con servicios de depilacion laser, cejas y unas, turnos online, panel administrativo, WhatsApp, ubicacion, SEO y base Supabase preparada.

## Stack

- Next.js App Router, TypeScript y Tailwind CSS
- Supabase Database/Auth con migracion SQL y RLS
- Zod, React Hook Form, Lucide Icons, Framer Motion y Vercel Analytics
- Vitest para reglas criticas de agenda

## Instalacion

```bash
npm.cmd install
npm.cmd run dev
```

Abrir `http://localhost:3000`.

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar valores reales:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_ALLOWED_EMAILS`
- `ADMIN_DEMO_PASSWORD`
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`

Sin Supabase, la app funciona en modo demo para probar flujo y UI. En produccion real, configurar Supabase y no depender del demo.

## Supabase

1. Crear proyecto Supabase.
2. Ejecutar `supabase/migrations/20260725140000_initial_beauty_booking_schema.sql` desde SQL Editor o CLI.
3. Confirmar que RLS quede activo en todas las tablas publicas.
4. Crear un usuario admin en Supabase Auth.
5. Agregar su email a `ADMIN_ALLOWED_EMAILS`.
6. Configurar en Vercel las variables `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.

La constraint de `appointments` evita solapamientos por profesional para estados `pending` y `confirmed`.

## Primer administrador

Produccion recomendada:

1. En Supabase Dashboard, ir a Authentication > Users.
2. Crear usuario con email real del administrador.
3. Definir contrasena segura.
4. Agregar ese email a `ADMIN_ALLOWED_EMAILS`.
5. Ingresar en `/admin/login`.

Demo local:

1. Definir `ADMIN_DEMO_PASSWORD` en `.env.local`.
2. Usar cualquier email y esa contrasena en `/admin/login`.

## Datos del negocio

El contenido inicial esta centralizado en `src/config/site.ts`:

- Nombre, duena, WhatsApp, Instagram, email, direccion, ciudad, barrio y Google Maps
- Horarios, servicios, duraciones, precios, promociones y profesionales
- Politicas de reserva, SEO, textos, galeria y placeholders de fotos

Las carpetas de imagenes estan en `public/images/*` con guias por tipo de foto.

## Deploy en Vercel

1. Crear o vincular el proyecto existente con `vercel.cmd link`.
2. Configurar variables de entorno de produccion.
3. Ejecutar:

```bash
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run build
vercel.cmd --prod
```

Si ya existe un proyecto Vercel, reutilizar `.vercel/project.json` y no crear duplicados.

## Dominio y analitica

- Conectar dominio desde Vercel Project Settings > Domains.
- Vercel Analytics esta incluido.
- GA4 se activa completando `NEXT_PUBLIC_GA_ID`.
- Meta Pixel se activa completando `NEXT_PUBLIC_META_PIXEL_ID`.

## Calidad

```bash
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run build
```

No subir `.env.local` ni claves reales al repositorio.
