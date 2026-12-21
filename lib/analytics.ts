type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

/** Sends a GA4 event if GA4 is loaded; does nothing otherwise. */
export function track(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, { page_path: window.location.pathname, ...params });
}

/**
 * Counts one WhatsApp button click: a GA4 "contact_click" event plus a hit on the
 * site's own counter (/api/wa, totals at /api/wa-stats). Never blocks the link.
 */
export function countWhatsApp(placement: string, extra: Record<string, unknown> = {}) {
  track("contact_click", { method: "whatsapp", placement, ...extra });
  if (typeof window === "undefined") return;
  try {
    const body = JSON.stringify({ page: window.location.pathname, placement });
    const blob = new Blob([body], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/wa", blob)) {
      fetch("/api/wa", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  } catch {
    /* counting must never break the button */
  }
}
