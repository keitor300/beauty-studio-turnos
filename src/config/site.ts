import type {
  Appointment,
  BusinessHour,
  BusinessSettings,
  Professional,
  ScheduleBlock,
  Service,
  ServiceCategory,
} from "@/lib/types";

export const businessSettings: BusinessSettings = {
  businessName: "[NOMBRE DEL ESTUDIO]",
  ownerName: "[NOMBRE DE LA DUENA]",
  logoUrl: "/images/place/logo-placeholder.svg",
  whatsapp: "[WHATSAPP]",
  instagram: "[INSTAGRAM]",
  email: "[EMAIL]",
  address: "[DIRECCION]",
  city: "[CIUDAD]",
  neighborhood: "[BARRIO]",
  mapUrl: "[GOOGLE MAPS URL]",
  timezone: "America/Argentina/Buenos_Aires",
  bookingPolicy:
    "Los turnos se reservan con anticipacion y pueden cancelarse o reprogramarse hasta 24 horas antes. Si tenes dudas medicas o estas bajo tratamiento, consultalo antes de reservar.",
  cancellationHours: 24,
  minAdvanceHours: 4,
  maxAdvanceDays: 45,
  defaultWhatsAppMessage:
    "Hola, vi la pagina de [NOMBRE DEL ESTUDIO] y quiero consultar por un turno.",
  seoTitle: "[NOMBRE DEL ESTUDIO] | Depilacion laser, cejas y unas en [CIUDAD]",
  seoDescription:
    "Turnos online para depilacion laser, cejas, manicura y unas en [CIUDAD]. Atencion personalizada y agenda simple desde el celular.",
  siteCredit: "Sitio editable por [CREDITO DEL SITIO]",
  colors: {
    background: "#fbf7ef",
    text: "#2a211b",
    accent: "#b89462",
  },
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "cat-laser",
    name: "Depilacion laser",
    slug: "depilacion-laser",
    description:
      "Sesiones programadas para distintas zonas, con preparacion previa y seguimiento responsable.",
    imageUrl:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    sortOrder: 1,
    active: true,
  },
  {
    id: "cat-cejas",
    name: "Cejas",
    slug: "cejas",
    description:
      "Perfilado, diseno y laminado con terminaciones limpias y naturales.",
    imageUrl:
      "https://images.unsplash.com/photo-1600428877878-1a0fd85beda7?auto=format&fit=crop&w=1200&q=80",
    sortOrder: 2,
    active: true,
  },
  {
    id: "cat-unas",
    name: "Unas",
    slug: "unas",
    description:
      "Manicura, semipermanente, kapping y sistemas pensados para tu rutina.",
    imageUrl:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
    sortOrder: 3,
    active: true,
  },
];

export const professionals: Professional[] = [
  {
    id: "pro-general",
    name: "[PROFESIONAL]",
    role: "Especialista beauty",
    bio: "Perfil editable desde configuracion. Agrega formacion, experiencia y especialidades reales.",
    imageUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=80",
    active: true,
  },
];

export const services: Service[] = [
  {
    id: "svc-laser-axilas",
    categoryId: "cat-laser",
    name: "Depilacion laser axilas",
    slug: "depilacion-laser-axilas",
    shortDescription: "Sesion breve para una zona de alta demanda.",
    description:
      "Tratamiento programado para axilas. Antes de reservar, revisa las recomendaciones y contraindiciones generales. La evaluacion profesional define si corresponde realizar la sesion.",
    benefits: ["Turno agil", "Seguimiento por sesion", "Preparacion clara"],
    durationMinutes: 30,
    cleanupMinutes: 10,
    price: null,
    promotionalPrice: null,
    imageUrl:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
    gallery: [],
    preparation: [
      "Evita sol directo o cama solar en la zona antes de la sesion.",
      "Asisti con la piel limpia, sin cremas ni desodorante.",
      "Consulta si estas embarazada, lactando o con medicacion fotosensible.",
    ],
    aftercare: [
      "Usa proteccion solar si la zona queda expuesta.",
      "Evita calor intenso y exfoliacion el mismo dia.",
    ],
    active: true,
    onlineBookingEnabled: true,
    depositRequired: false,
    depositAmount: null,
    sortOrder: 1,
    professionalIds: ["pro-general"],
  },
  {
    id: "svc-laser-piernas",
    categoryId: "cat-laser",
    name: "Depilacion laser piernas",
    slug: "depilacion-laser-piernas",
    shortDescription: "Sesion para piernas completas o zonas a definir.",
    description:
      "Servicio configurable para piernas completas, media pierna o combos. Ajusta precio y duracion segun la tecnologia y protocolo real del estudio.",
    benefits: ["Agenda planificada", "Apto para packs", "Tiempo de limpieza incluido"],
    durationMinutes: 60,
    cleanupMinutes: 15,
    price: null,
    promotionalPrice: null,
    imageUrl:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80",
    gallery: [],
    preparation: [
      "Rasura la zona segun indicacion del estudio.",
      "No uses autobronceante antes del turno.",
    ],
    aftercare: ["Hidrata la piel si no hay irritacion.", "Evita ejercicio intenso ese dia."],
    active: true,
    onlineBookingEnabled: true,
    depositRequired: false,
    depositAmount: null,
    sortOrder: 2,
    professionalIds: ["pro-general"],
  },
  {
    id: "svc-cejas-diseno",
    categoryId: "cat-cejas",
    name: "Diseno y perfilado de cejas",
    slug: "diseno-perfilado-cejas",
    shortDescription: "Forma cuidada segun tus facciones y preferencia.",
    description:
      "Perfilado con criterio estetico y terminacion natural. Puede combinarse con tinte, henna o laminado cuando corresponda.",
    benefits: ["Diseno personalizado", "Terminacion prolija", "Consulta previa breve"],
    durationMinutes: 40,
    cleanupMinutes: 10,
    price: null,
    promotionalPrice: null,
    imageUrl:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
    gallery: [],
    preparation: ["Evita depilarte unos dias antes.", "Conta si tu piel esta sensibilizada."],
    aftercare: ["No exfolies la zona el mismo dia.", "Evita maquillaje inmediato si hay sensibilidad."],
    active: true,
    onlineBookingEnabled: true,
    depositRequired: false,
    depositAmount: null,
    sortOrder: 3,
    professionalIds: ["pro-general"],
  },
  {
    id: "svc-cejas-laminado",
    categoryId: "cat-cejas",
    name: "Laminado de cejas",
    slug: "laminado-de-cejas",
    shortDescription: "Cejas peinadas, definidas y con acabado cuidado.",
    description:
      "Servicio para ordenar y realzar el pelo natural de la ceja. La duracion del resultado depende del cuidado posterior y del crecimiento propio.",
    benefits: ["Efecto ordenado", "Ideal para cejas rebeldes", "Puede sumarse perfilado"],
    durationMinutes: 60,
    cleanupMinutes: 10,
    price: null,
    promotionalPrice: null,
    imageUrl:
      "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=1200&q=80",
    gallery: [],
    preparation: ["No apliques aceites el dia del turno.", "Avisa si tenes irritacion o alergias."],
    aftercare: ["Evita mojar la zona durante las primeras horas.", "No frotes la ceja."],
    active: true,
    onlineBookingEnabled: true,
    depositRequired: false,
    depositAmount: null,
    sortOrder: 4,
    professionalIds: ["pro-general"],
  },
  {
    id: "svc-unas-semi",
    categoryId: "cat-unas",
    name: "Esmaltado semipermanente",
    slug: "esmaltado-semipermanente",
    shortDescription: "Color duradero con preparacion prolija de manicura.",
    description:
      "Servicio de manicura y esmaltado semipermanente. El precio final depende de retiro, nail art o reparaciones.",
    benefits: ["Acabado limpio", "Color configurable", "Preparado para nail art"],
    durationMinutes: 75,
    cleanupMinutes: 15,
    price: null,
    promotionalPrice: null,
    imageUrl:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80",
    gallery: [],
    preparation: ["Retira accesorios si molestan para trabajar.", "Trae referencias si queres diseno."],
    aftercare: ["Usa aceite de cuticulas si el estudio lo recomienda.", "Evita usar las unas como herramienta."],
    active: true,
    onlineBookingEnabled: true,
    depositRequired: false,
    depositAmount: null,
    sortOrder: 5,
    professionalIds: ["pro-general"],
  },
  {
    id: "svc-unas-kapping",
    categoryId: "cat-unas",
    name: "Kapping gel",
    slug: "kapping-gel",
    shortDescription: "Refuerzo para unas naturales con terminacion elegante.",
    description:
      "Kapping para proteger la una natural y mejorar su resistencia. Requiere mantenimiento segun crecimiento y rutina.",
    benefits: ["Refuerzo flexible", "Mantenimiento programable", "Terminacion natural"],
    durationMinutes: 90,
    cleanupMinutes: 15,
    price: null,
    promotionalPrice: null,
    imageUrl:
      "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=1200&q=80",
    gallery: [],
    preparation: ["No retires material por tu cuenta.", "Avisa si tenes unas fragiles o lesionadas."],
    aftercare: ["Agenda service a tiempo.", "Evita golpes y productos agresivos sin guantes."],
    active: true,
    onlineBookingEnabled: true,
    depositRequired: false,
    depositAmount: null,
    sortOrder: 6,
    professionalIds: ["pro-general"],
  },
];

export const businessHours: BusinessHour[] = [
  { id: "bh-1", weekday: 1, startTime: "09:00", endTime: "19:00", active: true },
  { id: "bh-2", weekday: 2, startTime: "09:00", endTime: "19:00", active: true },
  { id: "bh-3", weekday: 3, startTime: "09:00", endTime: "19:00", active: true },
  { id: "bh-4", weekday: 4, startTime: "09:00", endTime: "19:00", active: true },
  { id: "bh-5", weekday: 5, startTime: "09:00", endTime: "19:00", active: true },
  { id: "bh-6", weekday: 6, startTime: "10:00", endTime: "14:00", active: true },
];

export const scheduleBlocks: ScheduleBlock[] = [
  {
    id: "block-example",
    startAt: "2026-08-17T00:00:00-03:00",
    endAt: "2026-08-18T00:00:00-03:00",
    reason: "Feriado / bloqueo editable",
  },
];

export const demoAppointments: Appointment[] = [
  {
    id: "apt-demo-1",
    bookingCode: "BEL-1024",
    serviceId: "svc-cejas-diseno",
    professionalId: "pro-general",
    startAt: "2026-07-28T10:00:00-03:00",
    endAt: "2026-07-28T10:50:00-03:00",
    status: "confirmed",
    customerName: "Cliente demo",
    customerPhone: "[WHATSAPP]",
    customerEmail: null,
  },
];

export const galleryItems = [
  {
    category: "placeholder",
    title: "Antes y despues: cargar foto real",
    imageUrl:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    category: "placeholder",
    title: "Unas realizadas: cargar trabajo real",
    imageUrl:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    category: "placeholder",
    title: "Espacio del estudio: cargar foto real",
    imageUrl:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80",
  },
];

export const faqs = [
  {
    question: "Como reservo un turno?",
    answer:
      "Elegis el servicio, seleccionas dia y horario disponible, completas tus datos y recibis un codigo de reserva.",
  },
  {
    question: "Como cancelo o reprogramo?",
    answer:
      "Usa tu codigo de reserva y telefono para solicitar el cambio. La politica base permite cambios hasta 24 horas antes.",
  },
  {
    question: "Que medios de pago aceptan?",
    answer:
      "Completar con medios reales. El sistema queda preparado para sena futura, pero no cobra online sin credenciales configuradas.",
  },
  {
    question: "Como me preparo para depilacion laser?",
    answer:
      "Evita sol directo, autobronceantes y productos irritantes. Consulta antes si estas embarazada, lactando o tomando medicacion fotosensible.",
  },
  {
    question: "Hay contraindicaciones?",
    answer:
      "Puede haberlas segun piel, medicacion o tratamientos. La informacion de la web es orientativa y no reemplaza una consulta profesional.",
  },
  {
    question: "Cuanto dura una sesion?",
    answer:
      "Depende de la zona o servicio. Cada ficha muestra una duracion estimada y tiempo de preparacion entre turnos.",
  },
  {
    question: "Cada cuanto hago retoque de unas?",
    answer:
      "Depende del crecimiento y del sistema aplicado. En general se programa mantenimiento para evitar desprendimientos.",
  },
  {
    question: "Que cuidados posteriores necesito?",
    answer:
      "Cada servicio incluye cuidados especificos. Si notas irritacion persistente, escribi al estudio antes de aplicar productos.",
  },
];
