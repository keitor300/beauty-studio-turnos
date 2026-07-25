# Guia simple para configurar el negocio

## Datos principales

Editar `src/config/site.ts` y reemplazar:

- `[NOMBRE DEL ESTUDIO]`
- `[NOMBRE DE LA DUENA]`
- `[WHATSAPP]`
- `[INSTAGRAM]`
- `[EMAIL]`
- `[DIRECCION]`
- `[CIUDAD]`
- `[BARRIO]`
- `[GOOGLE MAPS URL]`

## Fotos

Reemplazar imagenes en:

- `public/images/hero`: foto principal del estudio o tratamiento
- `public/images/services`: fotos por servicio
- `public/images/gallery`: resultados reales con consentimiento
- `public/images/team`: equipo
- `public/images/place`: local, camilla, recepcion y logo

## Servicios y precios

En `src/config/site.ts`, editar el arreglo `services`:

- nombre
- slug
- descripcion
- duracion
- tiempo de limpieza
- precio
- precio promocional
- profesional
- si esta activo
- si se puede reservar online

Usar `price: null` si el precio todavia no debe mostrarse.

## Horarios

Editar `businessHours`:

- `weekday`: 0 domingo, 1 lunes, 2 martes, 3 miercoles, 4 jueves, 5 viernes, 6 sabado
- `startTime`
- `endTime`
- `active`

## Turnos

Las clientas reservan desde `/turnos`.

El panel esta en `/admin/login`.

Para confirmar, cancelar o marcar estados, entrar a `/admin/turnos`.

## Bloquear un dia u horario

Entrar a `/admin/agenda` y agregar un bloqueo con inicio, fin y motivo.

En produccion con Supabase, esos bloqueos deben guardarse en `schedule_blocks`.

## Crear el primer administrador

Opcion recomendada:

1. Crear usuario en Supabase Auth.
2. Completar `ADMIN_ALLOWED_EMAILS` con ese email.
3. Entrar a `/admin/login` con email y contrasena.

Opcion demo:

1. Definir `ADMIN_DEMO_PASSWORD`.
2. Entrar a `/admin/login` con cualquier email y esa contrasena.

## Antes de publicar con datos reales

- Completar telefono, direccion y mapa.
- Reemplazar fotos placeholders por fotos reales.
- Completar precios o mantenerlos ocultos.
- Revisar politica de cancelacion.
- Cargar profesionales reales.
- Configurar Supabase y migracion.
- Crear admin real.
- Definir dominio.
