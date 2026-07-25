export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function money(value: number | null) {
  if (value === null) return "Precio a completar";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function whatsappUrl(phone: string, message: string) {
  const normalized = phone.replace(/[^\d]/g, "");
  const target = normalized || "";
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}
