"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CalendarDays, CheckCircle2, Copy, Loader2, MessageCircle } from "lucide-react";
import { businessHours, businessSettings, professionals, serviceCategories, services } from "@/config/site";
import type { AvailableSlot } from "@/lib/booking";
import { formatAppointmentDate } from "@/lib/booking";
import { money, whatsappUrl } from "@/lib/format";
import { trackEvent } from "@/lib/analytics";

type BookingForm = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  comment: string;
  acceptedPolicy: boolean;
};

type SuccessState = {
  bookingCode: string;
  serviceName: string;
  startAt: string;
  customerName: string;
  whatsappMessage: string;
};

export function BookingFlow({ initialServiceSlug }: { initialServiceSlug?: string }) {
  const initialService = services.find((service) => service.slug === initialServiceSlug);
  const [categoryId, setCategoryId] = useState(initialService?.categoryId ?? serviceCategories[0]?.id ?? "");
  const [serviceId, setServiceId] = useState(initialService?.id ?? services[0]?.id ?? "");
  const [professionalId, setProfessionalId] = useState(professionals[0]?.id ?? "");
  const [date, setDate] = useState(getNextOpenDate);
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<SuccessState | null>(null);

  const filteredServices = useMemo(
    () => services.filter((service) => service.active && service.onlineBookingEnabled && service.categoryId === categoryId),
    [categoryId],
  );
  const activeServiceId = filteredServices.some((service) => service.id === serviceId) ? serviceId : filteredServices[0]?.id;
  const selectedService = services.find((service) => service.id === activeServiceId) ?? filteredServices[0] ?? services[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingForm>({
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      comment: "",
      acceptedPolicy: false,
    },
  });

  useEffect(() => {
    const controller = new AbortController();
    async function loadSlots() {
      if (!selectedService) return;
      setLoadingSlots(true);
      setSelectedSlot(null);
      setError("");
      try {
        const params = new URLSearchParams({
          serviceId: selectedService.id,
          professionalId,
          date,
        });
        const response = await fetch(`/api/availability?${params}`, { signal: controller.signal });
        const payload = (await response.json()) as { slots?: AvailableSlot[]; error?: string };
        if (!response.ok) throw new Error(payload.error || "No pudimos cargar horarios.");
        setSlots(payload.slots ?? []);
      } catch (slotError) {
        if (!controller.signal.aborted) {
          setError(slotError instanceof Error ? slotError.message : "No pudimos cargar horarios.");
          setSlots([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoadingSlots(false);
      }
    }

    loadSlots();
    trackEvent("booking_flow_started", { service: selectedService?.slug ?? "" });
    return () => controller.abort();
  }, [date, professionalId, selectedService]);

  async function onSubmit(values: BookingForm) {
    if (!selectedSlot || !selectedService) {
      setError("Elegi un horario disponible antes de confirmar.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const params = new URLSearchParams(window.location.search);
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          professionalId,
          startAt: selectedSlot.startAt,
          ...values,
          source: document.referrer || window.location.pathname,
          utmSource: params.get("utm_source") || "",
          utmMedium: params.get("utm_medium") || "",
          utmCampaign: params.get("utm_campaign") || "",
          utmContent: params.get("utm_content") || "",
        }),
      });
      const payload = (await response.json()) as SuccessState & { error?: string };
      if (!response.ok) throw new Error(payload.error || "No pudimos crear la reserva.");
      setSuccess(payload);
      trackEvent("booking_confirmed", { service: selectedService.slug });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "No pudimos crear la reserva.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    const summary = `Reserva ${success.bookingCode}\n${success.serviceName}\n${formatAppointmentDate(success.startAt)}\n${success.customerName}`;
    return (
      <div className="mx-auto max-w-3xl border border-line bg-surface p-6 shadow-[0_24px_70px_rgba(42,33,27,0.08)] sm:p-8">
        <CheckCircle2 className="text-champagne" size={34} />
        <h1 className="mt-4 font-serif text-4xl text-espresso">Turno reservado</h1>
        <p className="mt-3 text-muted">Guarda tu codigo y confirma por WhatsApp si el estudio lo requiere.</p>
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div className="border border-line bg-background p-4">
            <dt className="text-muted">Codigo</dt>
            <dd className="font-semibold text-espresso">{success.bookingCode}</dd>
          </div>
          <div className="border border-line bg-background p-4">
            <dt className="text-muted">Turno</dt>
            <dd className="font-semibold text-espresso">{formatAppointmentDate(success.startAt)}</dd>
          </div>
          <div className="border border-line bg-background p-4">
            <dt className="text-muted">Servicio</dt>
            <dd className="font-semibold text-espresso">{success.serviceName}</dd>
          </div>
          <div className="border border-line bg-background p-4">
            <dt className="text-muted">Cliente</dt>
            <dd className="font-semibold text-espresso">{success.customerName}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="inline-flex h-12 items-center justify-center gap-2 border border-line px-5 text-sm font-semibold text-espresso"
            onClick={() => navigator.clipboard.writeText(summary)}
          >
            <Copy size={16} /> Copiar datos
          </button>
          <a
            href={whatsappUrl(businessSettings.whatsapp, success.whatsappMessage)}
            className="inline-flex h-12 items-center justify-center gap-2 bg-espresso px-5 text-sm font-semibold text-white"
          >
            <MessageCircle size={16} /> Confirmar por WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="border border-line bg-surface p-5 sm:p-6">
        <CalendarDays className="text-champagne" size={26} />
        <h1 className="mt-4 font-serif text-4xl text-espresso">Elegi tu dia y horario</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Modo reserva sin cuenta para clientas. Los horarios se calculan con duracion del servicio, limpieza, bloqueos y turnos existentes.
        </p>
        <div className="mt-6 border border-champagne/40 bg-[#fff8ec] p-4 text-sm leading-6 text-muted">
          {process.env.NEXT_PUBLIC_SUPABASE_URL ? "Reservas conectadas a Supabase cuando las claves de servidor esten configuradas." : "Modo demo: conecta Supabase para guardar turnos reales en produccion."}
        </div>
      </aside>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-espresso">Categoria</span>
            <select
              className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm"
              value={categoryId}
              onChange={(event) => {
                const nextCategoryId = event.target.value;
                const nextService = services.find((service) => service.categoryId === nextCategoryId && service.active && service.onlineBookingEnabled);
                setCategoryId(nextCategoryId);
                if (nextService) setServiceId(nextService.id);
              }}
            >
              {serviceCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-espresso">Servicio</span>
            <select className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" value={selectedService?.id} onChange={(event) => setServiceId(event.target.value)}>
              {filteredServices.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="border border-line bg-surface p-5">
          <h2 className="font-serif text-2xl text-espresso">{selectedService?.name}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{selectedService?.shortDescription}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted">
            <span>{selectedService?.durationMinutes} min</span>
            <span>{money(selectedService?.promotionalPrice ?? selectedService?.price ?? null)}</span>
            <span>{selectedService?.depositRequired ? "Sena requerida" : "Sin sena online configurada"}</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-espresso">Profesional</span>
            <select className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" value={professionalId} onChange={(event) => setProfessionalId(event.target.value)}>
              {professionals.filter((professional) => professional.active).map((professional) => (
                <option key={professional.id} value={professional.id}>
                  {professional.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-espresso">Fecha</span>
            <input className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
        </div>

        <div>
          <span className="text-sm font-medium text-espresso">Horarios disponibles</span>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {loadingSlots ? (
              <div className="col-span-full flex h-24 items-center justify-center border border-line bg-surface text-muted">
                <Loader2 className="mr-2 animate-spin" size={18} /> Cargando
              </div>
            ) : slots.length ? (
              slots.map((slot) => (
                <button
                  key={slot.startAt}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`h-11 border text-sm font-medium transition ${
                    selectedSlot?.startAt === slot.startAt
                      ? "border-espresso bg-espresso text-white"
                      : "border-line bg-surface text-espresso hover:border-champagne"
                  }`}
                >
                  {slot.label}
                </button>
              ))
            ) : (
              <p className="col-span-full border border-line bg-surface p-4 text-sm text-muted">No hay horarios disponibles para esa fecha.</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-espresso">Nombre</span>
            <input className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" {...register("firstName", { required: "Ingresa tu nombre", minLength: 2 })} />
            {errors.firstName ? <span className="text-xs text-red-700">Ingresa tu nombre.</span> : null}
          </label>
          <label className="block">
            <span className="text-sm font-medium text-espresso">Apellido</span>
            <input className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" {...register("lastName", { required: true, minLength: 2 })} />
            {errors.lastName ? <span className="text-xs text-red-700">Ingresa tu apellido.</span> : null}
          </label>
          <label className="block">
            <span className="text-sm font-medium text-espresso">Telefono</span>
            <input className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" {...register("phone", { required: true, minLength: 8 })} />
            {errors.phone ? <span className="text-xs text-red-700">Ingresa un telefono valido.</span> : null}
          </label>
          <label className="block">
            <span className="text-sm font-medium text-espresso">Email opcional</span>
            <input className="mt-2 h-12 w-full border border-line bg-surface px-3 text-sm" type="email" {...register("email")} />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-espresso">Comentario opcional</span>
          <textarea className="mt-2 min-h-28 w-full border border-line bg-surface p-3 text-sm" {...register("comment")} />
        </label>

        <label className="flex gap-3 text-sm leading-6 text-muted">
          <input type="checkbox" className="mt-1 size-4 accent-champagne" {...register("acceptedPolicy", { required: true })} />
          <span>Acepto la politica de turnos: {businessSettings.bookingPolicy}</span>
        </label>
        {errors.acceptedPolicy ? <p className="text-sm text-red-700">Tenes que aceptar la politica de turnos.</p> : null}
        {error ? <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 bg-espresso px-6 text-sm font-semibold text-white transition hover:bg-champagne hover:text-espresso disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
          Confirmar reserva
        </button>
      </form>
    </div>
  );
}

function getNextOpenDate() {
  const openWeekdays = new Set(businessHours.filter((hour) => hour.active).map((hour) => hour.weekday));
  for (let offset = 1; offset <= 10; offset += 1) {
    const candidate = new Date(Date.now() + offset * 24 * 60 * 60 * 1000);
    if (openWeekdays.has(candidate.getDay())) return candidate.toISOString().slice(0, 10);
  }
  return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}
