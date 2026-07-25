import type { Appointment, BusinessHour, ScheduleBlock, Service } from "@/lib/types";

const BOOKED_STATUSES = new Set(["pending", "confirmed"]);

export type AvailabilityInput = {
  date: string;
  service: Service;
  professionalId?: string | null;
  businessHours: BusinessHour[];
  blocks: ScheduleBlock[];
  appointments: Appointment[];
  timezone: string;
  minAdvanceHours: number;
  maxAdvanceDays: number;
  now?: Date;
};

export type AvailableSlot = {
  label: string;
  startAt: string;
  endAt: string;
};

export function minutesFromTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

export function timeFromMinutes(value: number) {
  const hours = Math.floor(value / 60).toString().padStart(2, "0");
  const minutes = (value % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function localDateTime(date: string, minutes: number) {
  return `${date}T${timeFromMinutes(minutes)}:00-03:00`;
}

export function getWeekday(date: string, timezone: string) {
  const day = new Date(`${date}T12:00:00Z`);
  const value = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short",
  }).format(day);
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(value);
}

export function rangesOverlap(startA: string, endA: string, startB: string, endB: string) {
  return new Date(startA).getTime() < new Date(endB).getTime() && new Date(startB).getTime() < new Date(endA).getTime();
}

export function hasOverlap(
  startAt: string,
  endAt: string,
  appointments: Appointment[],
  blocks: ScheduleBlock[],
  professionalId?: string | null,
) {
  const conflictsAppointment = appointments.some((appointment) => {
    if (!BOOKED_STATUSES.has(appointment.status)) return false;
    if (professionalId && appointment.professionalId && appointment.professionalId !== professionalId) return false;
    return rangesOverlap(startAt, endAt, appointment.startAt, appointment.endAt);
  });

  const conflictsBlock = blocks.some((block) => {
    if (professionalId && block.professionalId && block.professionalId !== professionalId) return false;
    return rangesOverlap(startAt, endAt, block.startAt, block.endAt);
  });

  return conflictsAppointment || conflictsBlock;
}

export function calculateAvailability(input: AvailabilityInput): AvailableSlot[] {
  const now = input.now ?? new Date();
  const requestedMidday = new Date(`${input.date}T12:00:00-03:00`);
  const maxDate = new Date(now.getTime() + input.maxAdvanceDays * 24 * 60 * 60 * 1000);
  if (requestedMidday.getTime() > maxDate.getTime()) return [];

  const weekday = getWeekday(input.date, input.timezone);
  const totalMinutes = input.service.durationMinutes + input.service.cleanupMinutes;
  const hours = input.businessHours
    .filter((hour) => hour.active && hour.weekday === weekday)
    .filter((hour) => !input.professionalId || !hour.professionalId || hour.professionalId === input.professionalId);

  const slots: AvailableSlot[] = [];

  for (const hour of hours) {
    const start = minutesFromTime(hour.startTime);
    const end = minutesFromTime(hour.endTime);

    for (let minute = start; minute + totalMinutes <= end; minute += 15) {
      const startAt = localDateTime(input.date, minute);
      const endAt = localDateTime(input.date, minute + totalMinutes);
      const tooSoon = new Date(startAt).getTime() < now.getTime() + input.minAdvanceHours * 60 * 60 * 1000;
      if (tooSoon) continue;
      if (hasOverlap(startAt, endAt, input.appointments, input.blocks, input.professionalId)) continue;
      slots.push({ label: timeFromMinutes(minute), startAt, endAt });
    }
  }

  return slots;
}

export function createBookingCode(now = new Date()) {
  const stamp = now
    .toISOString()
    .replace(/\D/g, "")
    .slice(2, 12);
  const suffix = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `BEL-${stamp}-${suffix}`;
}

export function formatAppointmentDate(value: string) {
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date(value));
}
