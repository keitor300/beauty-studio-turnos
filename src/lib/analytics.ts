export function trackEvent(name: string, properties?: Record<string, string | number | boolean | null>) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("beauty:analytics", {
      detail: { name, properties: properties ?? {}, at: new Date().toISOString() },
    }),
  );

  fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name, properties }),
  }).catch(() => undefined);
}
