import { demoAppointments } from "@/config/site";
import type { Appointment } from "@/lib/types";

const globalForDemo = globalThis as unknown as {
  beautyDemoAppointments?: Appointment[];
};

export const demoStore = {
  appointments() {
    if (!globalForDemo.beautyDemoAppointments) {
      globalForDemo.beautyDemoAppointments = [...demoAppointments];
    }
    return globalForDemo.beautyDemoAppointments;
  },
  addAppointment(appointment: Appointment) {
    this.appointments().push(appointment);
  },
  updateAppointment(id: string, patch: Partial<Appointment>) {
    const appointments = this.appointments();
    const index = appointments.findIndex((appointment) => appointment.id === id);
    if (index >= 0) appointments[index] = { ...appointments[index], ...patch };
    return appointments[index] ?? null;
  },
};
