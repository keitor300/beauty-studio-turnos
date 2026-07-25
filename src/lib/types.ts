export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled_by_client"
  | "cancelled_by_business"
  | "no_show";

export type ServiceCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  active: boolean;
};

export type Service = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  durationMinutes: number;
  cleanupMinutes: number;
  price: number | null;
  promotionalPrice: number | null;
  imageUrl: string;
  gallery: string[];
  preparation: string[];
  aftercare: string[];
  active: boolean;
  onlineBookingEnabled: boolean;
  depositRequired: boolean;
  depositAmount: number | null;
  sortOrder: number;
  professionalIds: string[];
};

export type Professional = {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  active: boolean;
};

export type BusinessHour = {
  id: string;
  professionalId?: string | null;
  weekday: number;
  startTime: string;
  endTime: string;
  active: boolean;
};

export type ScheduleBlock = {
  id: string;
  professionalId?: string | null;
  startAt: string;
  endAt: string;
  reason: string;
};

export type Appointment = {
  id: string;
  bookingCode: string;
  customerId?: string;
  serviceId: string;
  professionalId?: string | null;
  startAt: string;
  endAt: string;
  status: AppointmentStatus;
  customerName: string;
  customerPhone: string;
  customerEmail?: string | null;
  customerNotes?: string | null;
  internalNotes?: string | null;
  source?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  depositStatus?: string | null;
  depositAmount?: number | null;
};

export type BusinessSettings = {
  businessName: string;
  ownerName: string;
  logoUrl: string;
  whatsapp: string;
  instagram: string;
  email: string;
  address: string;
  city: string;
  neighborhood: string;
  mapUrl: string;
  timezone: string;
  bookingPolicy: string;
  cancellationHours: number;
  minAdvanceHours: number;
  maxAdvanceDays: number;
  defaultWhatsAppMessage: string;
  seoTitle: string;
  seoDescription: string;
  siteCredit: string;
  colors: {
    background: string;
    text: string;
    accent: string;
  };
};
