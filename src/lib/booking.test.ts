import { describe, expect, it } from "vitest";
import { businessHours, businessSettings, services } from "@/config/site";
import { calculateAvailability, rangesOverlap } from "@/lib/booking";
import type { Appointment } from "@/lib/types";

const service = services[2];

describe("booking availability", () => {
  it("lists available slots for an open day", () => {
    const slots = calculateAvailability({
      date: "2026-07-28",
      service,
      professionalId: "pro-general",
      businessHours,
      blocks: [],
      appointments: [],
      timezone: businessSettings.timezone,
      minAdvanceHours: 0,
      maxAdvanceDays: 45,
      now: new Date("2026-07-25T12:00:00-03:00"),
    });

    expect(slots[0]?.label).toBe("09:00");
    expect(slots.length).toBeGreaterThan(10);
  });

  it("does not show occupied slots", () => {
    const appointments: Appointment[] = [
      {
        id: "test",
        bookingCode: "BEL-TEST",
        serviceId: service.id,
        professionalId: "pro-general",
        startAt: "2026-07-28T10:00:00-03:00",
        endAt: "2026-07-28T10:50:00-03:00",
        status: "confirmed",
        customerName: "Test",
        customerPhone: "111",
      },
    ];

    const slots = calculateAvailability({
      date: "2026-07-28",
      service,
      professionalId: "pro-general",
      businessHours,
      blocks: [],
      appointments,
      timezone: businessSettings.timezone,
      minAdvanceHours: 0,
      maxAdvanceDays: 45,
      now: new Date("2026-07-25T12:00:00-03:00"),
    });

    expect(slots.some((slot) => rangesOverlap(slot.startAt, slot.endAt, appointments[0].startAt, appointments[0].endAt))).toBe(false);
  });

  it("prevents duplicate overlap in the same professional agenda", () => {
    expect(
      rangesOverlap(
        "2026-07-28T10:15:00-03:00",
        "2026-07-28T10:55:00-03:00",
        "2026-07-28T10:00:00-03:00",
        "2026-07-28T10:50:00-03:00",
      ),
    ).toBe(true);
  });

  it("respects schedule blocks", () => {
    const slots = calculateAvailability({
      date: "2026-07-28",
      service,
      professionalId: "pro-general",
      businessHours,
      blocks: [
        {
          id: "block",
          professionalId: "pro-general",
          startAt: "2026-07-28T09:00:00-03:00",
          endAt: "2026-07-28T13:00:00-03:00",
          reason: "Capacitacion",
        },
      ],
      appointments: [],
      timezone: businessSettings.timezone,
      minAdvanceHours: 0,
      maxAdvanceDays: 45,
      now: new Date("2026-07-25T12:00:00-03:00"),
    });

    expect(slots.every((slot) => slot.label >= "13:00")).toBe(true);
  });
});
