import { track } from "./analytics";

export type LeadType = "audit" | "backlink-report" | "traffic-report" | "rank-report" | "newsletter" | "contact";

/** Sends a form submission to /api/lead. Resolves with an error message, or null on success. */
export async function submitLead(data: { type: LeadType; email?: string; website?: string; name?: string; keywords?: string; location?: string; message?: string }) {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, page: typeof window !== "undefined" ? window.location.pathname : "" }),
    });
    if (res.ok) {
      // GA4 events: newsletter sign ups are "sign_up"; an audit request with only a
      // website address (no email yet) is "audit_start"; every other form is "generate_lead".
      if (data.type === "newsletter") track("sign_up", { method: "newsletter" });
      else if (data.type === "audit" && !data.email) track("audit_start", { form_type: data.type });
      else track("generate_lead", { form_type: data.type });
      return null;
    }
    const json = await res.json().catch(() => ({}));
    return (json.error as string) || "Something went wrong. Please try again.";
  } catch {
    return "You seem to be offline. Check your connection and try again.";
  }
}
